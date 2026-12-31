export default function ServerBanner({ status }) {
  if (status === "waking") {
    return (
      <div className="server-banner" role="status">
        Waking up the server. This can take up to a minute on the free tier, and you can type your question meanwhile.
      </div>
    );
  }

  if (status === "down") {
    return (
      <div className="server-banner server-banner-error" role="alert">
        The server isn&apos;t responding right now. Please try again in a few minutes.
      </div>
    );
  }

  return null;
}
