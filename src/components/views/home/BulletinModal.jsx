export default function BulletinModal({ bulletin, onClose }) {
    if (!bulletin) return null;

    return (
        <div
            className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-6"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label="Security advisory"
                className="bg-dark border border-neon/40 rounded-xl p-8 max-w-lg w-full"
                onClick={e => e.stopPropagation()}
            >
                <p className="text-neon text-sm font-mono mb-3">
                    {bulletin.code} — {bulletin.severity}
                </p>

                <h2 className="text-2xl font-bold mb-4">
                    {bulletin.title}
                </h2>

                <p className="text-gray-400 mb-6">
                    {bulletin.desc}
                </p>

                <button
                    onClick={onClose}
                    className="bg-neon text-darker font-bold px-6 py-2 rounded"
                >
                    Close Advisory
                </button>
            </div>
        </div>
    );
}