import { type ReactNode } from 'react'
import { PiHeadset, PiMapPin } from 'react-icons/pi'

// اطلاعات نمونه؛ با اطلاعات واقعی خودت جایگزین کن
const phones = [
    { number: '۰۲۱-۰۰۰۰۰۰۰۰', tel: '02100000000', label: 'تلفن مرکزی' },
    { number: '۰۹۱۲۰۰۰۰۰۰۱', tel: '09120000001', label: 'پشتیبانی' },
    { number: '۰۹۱۲۰۰۰۰۰۰۲', tel: '09120000002', label: 'پشتیبانی' },
    { number: '۰۹۱۲۰۰۰۰۰۰۳', tel: '09120000003', label: 'نظرات و پیشنهادها (واتساپ)' },
]

interface ContactSectionProps {
    title: string
    icon: ReactNode
    image: string
    children: ReactNode
}

function ContactSection({ title, icon, image, children }: ContactSectionProps) {
    return (
        <section className="flex flex-col gap-8 rounded-2xl bg-white p-6 shadow-sm md:flex-row md:p-8">
            {/* در حالت rtl متن سمت راست و تصویر سمت چپ قرار می‌گیرد */}
            <div className="min-w-0 flex-1">
                <h2 className="flex items-center gap-2 border-b border-gray-200 pb-4 text-xl font-extrabold text-gray-800">
                    <span className="text-2xl">{icon}</span>
                    {title}
                </h2>
                <div className="pt-6 leading-8 text-gray-700">{children}</div>
            </div>

            <div className="flex items-center justify-center md:w-72">
                <img src={image} alt="" className="w-full max-w-[260px]" />
            </div>
        </section>
    )
}

export default function ContactPage() {
    return (
        <div dir="rtl" className="flex flex-col gap-4 py-6">
            <ContactSection title="ارتباط با ما" icon={<PiHeadset />} image="/images/support.svg">
                <p>
                    برای ارتباط با ما می‌توانید با شماره‌های زیر تماس بگیرید. در صورت عدم
                    پاسخگویی، لطفاً پیامک ارسال کنید.
                </p>

                <ul className="my-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {phones.map((phone) => (
                        <li key={phone.tel} className="flex flex-wrap items-baseline gap-2">
                            <a href={`tel:${phone.tel}`} dir="ltr" className="text-lg font-extrabold text-gray-900 hover:text-green-600">
                                {phone.number}
                            </a>
                            <span className="text-xs text-gray-500">{phone.label}</span>
                        </li>
                    ))}
                </ul>

                <p>
                    تیم ما از ساعت <strong className="text-red-500">۰۹:۰۰ تا ۲۳:۵۹</strong> آماده
                    پاسخگویی به شماست.
                </p>
                <p className="mt-3">
                    برای سفارش‌های ثبت‌شده، شماره‌های پشتیبانی ۲۴ ساعته پاسخگو هستند.
                </p>
            </ContactSection>

            <ContactSection title="آدرس" icon={<PiMapPin />} image="/images/building.svg">
                <p>آدرس دفتر خود را اینجا بنویسید.</p>
                <div className="mt-4 space-y-2 text-sm text-gray-500">
                    <p>این دفتر فقط برای امور اداری است و هیچ تفریحی در این مکان انجام نمی‌شود.</p>
                    <p>
                        برای مشاهده مجوزها{' '}
                        <a href="#" className="text-blue-600 hover:underline">اینجا کلیک کنید</a>.
                    </p>
                </div>
            </ContactSection>
        </div>
    )
}
