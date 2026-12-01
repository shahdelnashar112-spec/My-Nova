import { Link, useNavigate } from "react-router-dom";
import { LogIn, UserPlus, ChevronLeft } from "lucide-react";
import BrandLogo from "../components/BrandLogo.jsx";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome">
      <header className="welcome__header">
        <BrandLogo subtitle="بوابة أصحاب العلامات التجارية" />
      </header>

      <main className="welcome__main">
        <section className="welcome-card">
          <div className="welcome-card__logo-ring">
            <div className="welcome-card__logo">س</div>
          </div>

          <h1 className="welcome-card__title">
            مرحباً بك <span aria-hidden="true">👋</span>
          </h1>
          <p className="welcome-card__subtitle">هل لديك حساب بالفعل؟</p>

          <button
            type="button"
            className="option option--dark"
            onClick={() => navigate("/login")}
          >
            <span className="option__icon option__icon--gold">
              <LogIn size={29} />
            </span>
            <span className="option__body">
              <span className="option__title">لدي حساب بالفعل</span>
              <span className="option__desc">
                سجّل الدخول للوصول إلى لوحة تحكم علامتك التجارية.
              </span>
            </span>
            <span className="option__chevron">
              <ChevronLeft size={22} />
            </span>
          </button>

          <button
            type="button"
            className="option option--light"
            onClick={() => navigate("/register")}
          >
            <span className="option__icon option__icon--soft">
              <UserPlus size={29} />
            </span>
            <span className="option__body">
              <span className="option__title">ليس لدي حساب</span>
              <span className="option__desc">
                أنشئ حساباً جديداً وأضف علامتك التجارية إلى المنصة.
              </span>
            </span>
            <span className="option__chevron">
              <ChevronLeft size={22} />
            </span>
          </button>

          <div className="welcome-card__divider" />

          <p className="welcome-card__note">
            أنت تمثل علامة تجارية وترغب في البيع عبر المنصة؟
          </p>
          <Link to="/register" className="welcome-card__link">
            ابدأ الآن بإضافة علامتك التجارية.
          </Link>
        </section>
      </main>

      <footer className="welcome__footer">© 2026 سوق العلامات المحلية</footer>
    </div>
  );
}
