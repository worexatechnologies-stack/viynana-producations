import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import fs from "fs";
import { spawn } from "child_process";
import net from "net";
function portfolioSubsitePlugin() {
    return {
        name: "portfolio-subsite",
        configureServer(server) {
            server.middlewares.use((req, res, next) => {
                const url = req.url?.split("?")[0];
                if (url === "/portfolio/") {
                    res.statusCode = 301;
                    res.setHeader("Location", "/portfolio");
                    return res.end();
                }
                if (url === "/portfolio") {
                    const indexPath = path.resolve(__dirname, "public/portfolio/index.html");
                    if (fs.existsSync(indexPath)) {
                        res.setHeader("Content-Type", "text/html");
                        return res.end(fs.readFileSync(indexPath, "utf8"));
                    }
                }
                next();
            });
        },
    };
}
function autoApiServerPlugin() {
    return {
        name: "auto-api-server",
        configureServer() {
            const tester = net.createServer();
            tester.once("error", (err) => {
                if (err.code === "EADDRINUSE") {
                    console.log("ℹ️ Contact API server is already active on port 3001");
                }
            });
            tester.once("listening", () => {
                tester.close(() => {
                    console.log("🚀 Auto-starting api-server.js on port 3001 for contact form...");
                    const apiProcess = spawn(process.execPath, ["api-server.js"], {
                        cwd: __dirname,
                        stdio: "inherit",
                    });
                    process.on("exit", () => {
                        try {
                            apiProcess.kill();
                        }
                        catch {
                            // ignore
                        }
                    });
                });
            });
            tester.listen(3001);
        },
    };
}
export default defineConfig({
    plugins: [react(), tailwindcss(), autoApiServerPlugin(), portfolioSubsitePlugin()],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
    server: {
        host: true,
        port: 5173,
        allowedHosts: true,
        watch: {
            ignored: ["**/public/*.mp4", "**/public/**/*.mp4", "**/data/inquiries.json"],
        },
        proxy: {
            "/api": {
                target: "http://localhost:3001",
                changeOrigin: true,
                secure: false,
            },
        },
    },
    preview: {
        host: true,
        port: 4173,
        allowedHosts: true,
    },
    base: "/",
    esbuild: {
        target: "es2022",
        supported: {
            destructuring: true,
        },
    },
    optimizeDeps: {
        esbuildOptions: {
            target: "es2022",
            supported: {
                destructuring: true,
            },
        },
    },
    environments: {
        client: {
            build: {
                target: "es2022",
            },
        },
    },
    build: {
        target: "es2022",
        outDir: "build",
        assetsDir: "assets",
        // Increase chunk size warning threshold slightly for animation-heavy app
        chunkSizeWarningLimit: 600,
        rollupOptions: {
            output: {
                manualChunks(id) {
                    // Core React vendor
                    if (id.includes("node_modules/react/") || id.includes("node_modules/react-dom/") || id.includes("node_modules/react-router-dom/") || id.includes("node_modules/scheduler/")) {
                        return "vendor";
                    }
                    // Heavy animation libraries in a separate async chunk
                    if (id.includes("node_modules/framer-motion/") || id.includes("node_modules/motion/")) {
                        return "framer-motion";
                    }
                    if (id.includes("node_modules/lenis/")) {
                        return "lenis";
                    }
                    // Lucide icons tree-shaken separately
                    if (id.includes("node_modules/lucide-react/")) {
                        return "lucide";
                    }
                },
            },
        },
    },
});
