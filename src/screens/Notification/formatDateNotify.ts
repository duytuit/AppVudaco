export function formatDateNotify(createdAt: string) {
    try {
        if (!createdAt) return "";

        const now = new Date();
        const date = new Date(createdAt);

        // Date không hợp lệ
        if (isNaN(date.getTime())) {
            return "";
        }

        const diffMs = now.getTime() - date.getTime();
        const diffMinutes = Math.floor(diffMs / (1000 * 60));
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

        // Cùng ngày
        const isSameDay =
            now.getDate() === date.getDate() &&
            now.getMonth() === date.getMonth() &&
            now.getFullYear() === date.getFullYear();

        // Hôm qua
        const yesterday = new Date(now);
        yesterday.setDate(now.getDate() - 1);

        const isYesterday =
            date.getDate() === yesterday.getDate() &&
            date.getMonth() === yesterday.getMonth() &&
            date.getFullYear() === yesterday.getFullYear();

        if (diffMinutes < 1) {
            return "vừa xong";
        }

        if (diffMinutes < 60) {
            return `${diffMinutes} phút trước`;
        }

        if (isSameDay) {
            return `${diffHours} giờ trước`;
        }

        if (isYesterday) {
            return "hôm qua";
        }

        // Xa hơn hôm qua → format ngày
        const dd = String(date.getDate()).padStart(2, "0");
        const mm = String(date.getMonth() + 1).padStart(2, "0");
        const yyyy = date.getFullYear();

        return `${dd}/${mm}/${yyyy}`;
    } catch (error) {
        console.error("formatDateNotify error:", error);
        return "";
    }
}
