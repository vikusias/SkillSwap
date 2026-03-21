import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import path from "path";
export default defineConfig({
    plugins: [react(), svgr()],
    build: {
        rollupOptions: {
            output: {
                manualChunks: function (id) {
                    if (!id.includes("node_modules")) {
                        return;
                    }
                    if (id.includes("/react-select/") ||
                        id.includes("/react-datepicker/") ||
                        id.includes("/date-fns/")) {
                        return "form-vendor";
                    }
                    if (id.includes("/swiper/")) {
                        return "swiper-vendor";
                    }
                },
            },
        },
    },
    resolve: {
        alias: {
            "@app": path.resolve(__dirname, "src/app"),
            "@pages": path.resolve(__dirname, "src/pages"),
            "@widgets": path.resolve(__dirname, "src/widgets"),
            "@features": path.resolve(__dirname, "src/features"),
            "@entities": path.resolve(__dirname, "src/entities"),
            "@shared": path.resolve(__dirname, "src/shared"),
            '@': path.resolve(__dirname, 'src'),
        },
    },
});
