import { Outlet } from "react-router";

export function MainLayout() {
  return (
    <>
      <header>Navbar</header>

      <Outlet />

      <footer>Footer</footer>
    </>
  );
}
