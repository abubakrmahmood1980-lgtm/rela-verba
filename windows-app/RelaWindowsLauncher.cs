using System;
using System.Diagnostics;
using System.IO;
using System.Net;
using System.Runtime.InteropServices;
using System.Threading;
using System.Windows.Forms;

namespace RelaWindowsApp
{
    internal static class Program
    {
        [DllImport("user32.dll")]
        private static extern bool MoveWindow(IntPtr hWnd, int X, int Y, int nWidth, int nHeight, bool bRepaint);

        private const int PORT = 3847;
        private const string APP_URL = "http://127.0.0.1:3847/?mode=mobile-win";
        private const string HEALTH_URL = "http://127.0.0.1:3847/api/health";

        [STAThread]
        static void Main()
        {
            string exeDir = AppDomain.CurrentDomain.BaseDirectory;
            string appDir = Path.Combine(exeDir, "rela-verba");
            if (!File.Exists(Path.Combine(appDir, "server.mjs")))
            {
                appDir = exeDir;
            }
            string serverScript = Path.Combine(appDir, "server.mjs");

            // 1. Ensure local offline Node server is running silently
            if (!IsServerAlive())
            {
                if (!File.Exists(serverScript))
                {
                    MessageBox.Show("Could not find rela-verba\\server.mjs next to RELA.exe.", "RELA", MessageBoxButtons.OK, MessageBoxIcon.Error);
                    return;
                }
                try
                {
                    var nodeInfo = new ProcessStartInfo
                    {
                        FileName = "node",
                        Arguments = "\"" + serverScript + "\"",
                        WorkingDirectory = appDir,
                        UseShellExecute = false,
                        CreateNoWindow = true,
                        WindowStyle = ProcessWindowStyle.Hidden
                    };
                    Process.Start(nodeInfo);

                    for (int i = 0; i < 35; i++)
                    {
                        Thread.Sleep(150);
                        if (IsServerAlive()) break;
                    }
                }
                catch (Exception ex)
                {
                    MessageBox.Show("Failed to start RELA local server (Node.js required):\n" + ex.Message, "RELA", MessageBoxButtons.OK, MessageBoxIcon.Error);
                    return;
                }
            }

            // 2. Calculate tall mobile portrait window geometry centered on primary screen
            var wa = Screen.PrimaryScreen.WorkingArea;
            int winHeight = Math.Min(880, Math.Max(680, wa.Height - 40));
            int winWidth = Math.Min(430, Math.Max(390, (int)Math.Round(winHeight * 0.49)));
            int posX = wa.Left + (wa.Width - winWidth) / 2;
            int posY = wa.Top + (wa.Height - winHeight) / 2;

            // 3. Find Microsoft Edge or Google Chrome for native standalone frameless App Window
            string browserPath = FindChromiumBrowser();
            if (browserPath == null)
            {
                Process.Start(new ProcessStartInfo(APP_URL) { UseShellExecute = true });
                return;
            }

            string profileDir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "RELA_Windows_Profile");
            Directory.CreateDirectory(profileDir);

            string args = string.Format(
                "--app=\"{0}\" --user-data-dir=\"{1}\" --window-size={2},{3} --window-position={4},{5} --no-first-run --no-default-browser-check --disable-extensions",
                APP_URL, profileDir, winWidth, winHeight, posX, posY
            );

            var p = Process.Start(new ProcessStartInfo
            {
                FileName = browserPath,
                Arguments = args,
                UseShellExecute = false
            });

            // Enforce exact portrait mobile dimensions right after window appears
            if (p != null)
            {
                for (int i = 0; i < 30; i++)
                {
                    Thread.Sleep(120);
                    try
                    {
                        p.Refresh();
                        if (p.MainWindowHandle != IntPtr.Zero)
                        {
                            MoveWindow(p.MainWindowHandle, posX, posY, winWidth, winHeight, true);
                            break;
                        }
                    }
                    catch { break; }
                }
            }
        }

        private static bool IsServerAlive()
        {
            try
            {
                var req = (HttpWebRequest)WebRequest.Create(HEALTH_URL);
                req.Timeout = 450;
                using (var resp = (HttpWebResponse)req.GetResponse())
                {
                    return resp.StatusCode == HttpStatusCode.OK;
                }
            }
            catch
            {
                return false;
            }
        }

        private static string FindChromiumBrowser()
        {
            string[] candidates = new[]
            {
                @"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
                @"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
                @"C:\Program Files\Google\Chrome\Application\chrome.exe",
                @"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
            };
            foreach (var c in candidates)
            {
                if (File.Exists(c)) return c;
            }
            return null;
        }
    }
}
