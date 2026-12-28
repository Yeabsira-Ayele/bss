interface FooterProps {
  appName: string;
}

export function Footer({ appName }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-bar">
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} {appName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
