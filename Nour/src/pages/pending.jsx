import {
   Hourglass,
  Check,
  Send,
  Package,
  Layers,
  Trophy,
  User,
  ArrowRight,
} from "lucide-react";

import BrandLogo from "../components/BrandLogo.jsx";
import "./login.css";
import "./pending.css";

export default function Pending() {
  return (
    <div className="login-page">

      {/* الجزء الاول - الشمال */}
      <section className="login-left">

        <div className="login-left-top">
          <span>نظام إدارة المخزن</span>
          <Package size={16} />
        </div>

        <div className="login-marketing">
          <h2>
            كل طلب يصل <span>كاملاً</span> إلى عميله
            <br />
            من أكثر من علامة تجارية.
          </h2>

          <p>
            استلام المنتجات، تغليفها والتحقق منها، تجميع الطلبات وتسليمها للمندوب
            <br />
            من مكان واحد.
          </p>
        </div>

      <div className="login-features">

  <div className="login-feature">
    <Send size={19} />
    <span>شحن</span>
  </div>

  <div className="login-feature">
    <Package size={19} />
    <span>تغليف</span>
  </div>

  <div className="login-feature">
    <Layers size={19} />
    <span>تجميع</span>
  </div>

  <div className="login-feature">
    <Trophy size={19} />
    <span>استلام</span>
  </div>

</div>
      </section>

      {/* الجزء التانى - اليمين */}
      <section className="login-right">

        <header className="login-header">
          <BrandLogo subtitle="إدارة المخزن" />
        </header>

        <main className="login-content">

          <div className="pending-card">

            <div className="pending-icon">
              <Hourglass size={35} strokeWidth={1.7} />
            </div>

            <h1>الحساب قيد المراجعة</h1>

            <p className="pending-description">
              تم استلام بيانات الحساب وسيتم تفعيل الدخول بعد مراجعة الحساب.
            </p>

            <div className="pending-steps">

              <div className="pending-step">
                <span className="step-number completed">
                  <Check size={15} />
                </span>

                <span>تم استلام بيانات الحساب</span>

                <strong className="step-status">مكتمل</strong>
              </div>

              <div className="pending-step">
                <span className="step-number active">2</span>

                <span>مراجعة الحساب</span>

                <strong className="step-status">قيد التنفيذ</strong>
              </div>

              <div className="pending-step">
                <span className="step-number">3</span>

                <span>تفعيل الوصول إلى لوحة المخزن</span>
              </div>

            </div>

            <button
              className="pending-button"
              onClick={() => window.location.href = "/login"}
            >
              الرجوع إلى تسجيل الدخول
            </button>

        

          </div>

        </main>

        <footer className="login-footer">
          <a href="#" className="login-help">
            المساعدة والدعم
          </a>

          <span className="login-copyright">
            © 2026 سوق العلامات المحلية
          </span>
        </footer>

      </section>

    </div>
  );
}