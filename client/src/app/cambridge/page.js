import Link from "next/link";

export default function CambridgePage() {
    const books = [
        { number: 15, tests: 4, year: "2020" },
        { number: 16, tests: 4, year: "2021" },
        { number: 17, tests: 4, year: "2022" },
        { number: 18, tests: 4, year: "2023" },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-cyan-800 py-12 px-4">
                <div className="max-w-7xl mx-auto">
                    <Link href="/" className="inline-flex items-center gap-2 text-emerald-200 hover:text-white transition-colors mb-6 group">
                        <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Home
                    </Link>
                    <h1 className="text-3xl font-bold text-white mb-2">Cambridge IELTS Books</h1>
                    <p className="text-emerald-200">Practice with authentic Cambridge IELTS test materials. No login required.</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-12 -mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {books.map((book) => (
                        <Link key={book.number} href={`/cambridge/book-${book.number}`} className="group">
                            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                                <div className="h-40 bg-gradient-to-br from-emerald-500 to-teal-600 p-6 relative overflow-hidden flex items-center justify-center">
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                                    <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
                                    <div className="text-center relative z-10">
                                        <div className="text-5xl font-bold text-white mb-1">{book.number}</div>
                                        <div className="text-emerald-100 text-sm">Cambridge IELTS</div>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
                                        Book {book.number}
                                    </h3>
                                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                                        <span>{book.tests} Tests</span>
                                        <span>{book.year}</span>
                                    </div>
                                    <div className="flex items-center text-emerald-600 font-medium text-sm">
                                        View Tests
                                        <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Info Banner */}
                <div className="mt-12 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-100">
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center flex-shrink-0">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-900 mb-1">Official Cambridge Materials</h4>
                            <p className="text-sm text-gray-600">
                                These practice tests are based on the official Cambridge IELTS books.
                                They provide the most accurate representation of the real exam format and difficulty.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
