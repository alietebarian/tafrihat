import { Link } from "react-router-dom";

export default function Cart() {
  return (
    <section className="panel flex flex-col items-center gap-4 py-16 text-center">
      <h1 className="page-title">سبد خرید</h1>
      <p className="text-slate-500">هنوز بلیطی در سبد خرید نیست.</p>
      <Link to="/products" className="btn-primary">دیدن تفریحات</Link>
    </section>
  );
}
