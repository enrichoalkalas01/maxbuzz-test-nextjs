export function formattedDate({ isoDate = null }) {
    const date = new Date(isoDate);
    const formattedDate = new Intl.DateTimeFormat("id-ID", {
        dateStyle: "short",
        timeStyle: "medium",
    }).format(date);

    return formattedDate;
}
