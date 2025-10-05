export default function Footer() {
  return (
    <footer className="border-t border-border/40 py-6">
      <div className="container mx-auto px-4">
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Apex Assist. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
