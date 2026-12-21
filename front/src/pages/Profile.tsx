import { Link } from "react-router-dom";

export default function Profile() {
  return (
    <section className="panel flex flex-col items-center gap-4 py-16 text-center">
      <h1 className="page-title">پروفایل</h1>
      <p className="text-slate-500">اطلاعات حساب به‌زودی اینجا نمایش داده می‌شود.</p>
      <Link to="/products" className="btn-primary">دیدن تفریحات</Link>
    </section>
  );
}
