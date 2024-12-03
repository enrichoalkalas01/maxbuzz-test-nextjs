import Header from "@/components/homepages/navbar/header";

export default function LayoutHomepages({ children }) {
    return (
        <>
            <section className="w-full">
                <div className="w-full">
                    <Header />
                </div>
                <div className="w-full">
                    <div className="w-full md:w-5/6 mx-auto flex justify-center items-center justify-between px-12 py-4">
                        {children}
                    </div>
                </div>
            </section>
        </>
    );
}
