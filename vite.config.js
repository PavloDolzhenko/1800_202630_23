import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                index:      resolve(__dirname, "index.html"),
                login:      resolve(__dirname, "login.html"),
                landing:    resolve(__dirname, "landing.html"),
                activities: resolve(__dirname, "activities.html"),
                game:       resolve(__dirname, "game.html"),
                tips:       resolve(__dirname, "tips.html"),
                chat:       resolve(__dirname, "chat.html"),
                chatting:   resolve(__dirname, "chatting.html"),
                addFriend:  resolve(__dirname, "add-friend.html"),
                profile:    resolve(__dirname, "profile.html"),
                settings:   resolve(__dirname, "settings.html")
            }
        }
    }
});
