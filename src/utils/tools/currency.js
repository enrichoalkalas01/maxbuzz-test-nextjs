export function currencyFormatToIDR({
    amount = 0,
    version = "id-ID",
    currency = "IDR",
}) {
    return Number(amount).toLocaleString(version, {
        style: "currency",
        currency: currency,
    });
}
