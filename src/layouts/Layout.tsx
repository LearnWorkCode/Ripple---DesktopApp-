import './Main.css';
import './Layout.css';
import {Link} from "react-router-dom";

function Layout({ children }: { children: React.ReactNode }) {
  return (
      <>
        <header>
          <nav>
            <Link to="/">
              Главная
            </Link>
            <Link to="/new">
              Новая заметка
            </Link>
            <Link to="/test">
              0_0
            </Link>
          </nav>
        </header>

        {/* Основной контент */}
        <main>
          {children}
        </main>
      </>
  );
}

export default Layout;