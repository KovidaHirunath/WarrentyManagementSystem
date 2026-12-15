export function DownloadCertificateLink({ url, productName }: { url?: string; productName: string }) {
  const className = "text-xs font-semibold text-blue-600 hover:underline";
  const label = `Download certificate for ${productName}`;

  if (url) {
    return (
      <a href={url} download aria-label={label} className={className}>
        Download certificate
      </a>
    );
  }

  // TODO: point this at the certificate endpoint once the backend has one.
  return (
    <button type="button" aria-label={label} className={className}>
      Download certificate
    </button>
  );
}
