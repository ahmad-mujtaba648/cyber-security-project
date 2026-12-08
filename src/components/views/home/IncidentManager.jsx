import { useState, useRef } from 'react';

const storageKey = 'cybersec_incidents';

const initialIncidents = [
    {
        id: 101,
        title: 'SSH Brute Force Attack detected',
        category: 'Unauthorized Access',
        severity: 'High'
    },
    {
        id: 102,
        title: 'Suspicious Executive Spear-Phishing',
        category: 'Phishing',
        severity: 'Critical'
    },
    {
        id: 103,
        title: 'Outdated OpenSSL library warning',
        category: 'Malware',
        severity: 'Medium'
    }
];

const emptyForm = {
    title: '',
    category: '',
    severity: 'Low'
};

const categories = [
    'Malware',
    'Phishing',
    'DDoS',
    'Unauthorized Access',
    'Ransomware'
];

const severityColors = {
    Low: 'bg-green-950 border-green-700 text-green-400',
    Medium: 'bg-yellow-950 border-yellow-700 text-yellow-400',
    High: 'bg-orange-950 border-orange-700 text-orange-400',
    Critical: 'bg-red-950 border-red-700 text-red-400'
};

const inputStyle =
    'w-full bg-darker border border-gray-700 rounded px-4 py-2 text-white focus:outline-none focus:border-neon transition-colors';

export default function IncidentManager() {

    const [incidents, setIncidents] = useState(() => {
        try {
            const saved = JSON.parse(localStorage.getItem(storageKey));
            return Array.isArray(saved) ? saved : initialIncidents;
        } catch {
            return initialIncidents;
        }
    });

    const [form, setForm] = useState(emptyForm);
    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const formRef = useRef(null);

    function saveIncidents(updated) {
        try {
            localStorage.setItem(storageKey, JSON.stringify(updated));
            setIncidents(updated);
            return true;
        } catch {
            setError('Unable to save records to Local Storage.');
            return false;
        }
    }

    function handleChange(e) {
        const { name, value } = e.target;

        setForm(previous => ({
            ...previous,
            [name]: value
        }));

        setError('');
        setMessage('');
    }

    function resetForm() {
        setForm(emptyForm);
        setEditId(null);
        setError('');
    }

    function handleSubmit(e) {
        e.preventDefault();

        const title = form.title.trim();

        setError('');
        setMessage('');

        if (!title || !form.category) {
            setError('Please complete all required fields.');
            return;
        }

        const duplicate = incidents.some(item =>
            item.id !== editId &&
            item.title.toLowerCase() === title.toLowerCase()
        );

        if (duplicate) {
            setError('An incident with this title already exists.');
            return;
        }

        const record = {
            ...form,
            title
        };

        let updated;

        if (editId !== null) {
            updated = incidents.map(item =>
                item.id === editId
                    ? { ...item, ...record }
                    : item
            );
        } else {
            updated = [
                { id: Date.now(), ...record },
                ...incidents
            ];
        }

        if (saveIncidents(updated)) {
            setMessage(
                editId !== null
                    ? 'Incident updated successfully.'
                    : 'Incident added successfully.'
            );

            resetForm();
        }
    }

    function editIncident(id) {
        const record = incidents.find(item => item.id === id);

        if (!record) return;

        setForm({
            title: record.title,
            category: record.category,
            severity: record.severity
        });

        setEditId(id);
        setMessage('');
        setError('');

        formRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }

    function deleteIncident(id) {
        if (!window.confirm('Are you sure you want to delete this incident?')) {
            return;
        }

        const updated = incidents.filter(item => item.id !== id);

        if (saveIncidents(updated)) {
            if (editId === id) resetForm();
            setMessage('Incident deleted successfully.');
        }
    }

    const term = search.toLowerCase().trim();

    const filtered = incidents.filter(item =>
        item.title.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term) ||
        item.severity.toLowerCase().includes(term)
    );

    return (
        <section
            id="incident-manager"
            className="max-w-7xl mx-auto px-6 py-16 border-t border-gray-800 scroll-mt-24"
        >

            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-2">
                    Security <span className="text-neon">Incident Logs</span>
                </h2>

                <p className="text-gray-400 text-sm">
                    Create, review, update and manage network threat logs
                    saved directly to Local Storage.
                </p>
            </div>

            <div
                ref={formRef}
                className="bg-dark border border-gray-800 rounded-xl p-6 md:p-8 shadow-2xl mb-8"
            >

                <h3 className="text-xl font-bold mb-4">
                    <span className="text-neon">▸ </span>
                    {editId !== null
                        ? `Editing Incident #${editId}`
                        : 'Log New Incident'}
                </h3>

                <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4"
                >

                    <div>
                        <label
                            htmlFor="threatTitle"
                            className="block text-xs text-gray-400 mb-1"
                        >
                            Incident Title / Threat
                        </label>

                        <input
                            id="threatTitle"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="e.g. Suspicious login attempt"
                            required
                            className={inputStyle}
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="threatCategory"
                            className="block text-xs text-gray-400 mb-1"
                        >
                            Attack Vector / Category
                        </label>

                        <select
                            id="threatCategory"
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                            required
                            className={inputStyle}
                        >
                            <option value="">Select Category</option>

                            {categories.map(category => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label
                            htmlFor="threatSeverity"
                            className="block text-xs text-gray-400 mb-1"
                        >
                            Severity Level
                        </label>

                        <select
                            id="threatSeverity"
                            name="severity"
                            value={form.severity}
                            onChange={handleChange}
                            className={inputStyle}
                        >
                            {Object.keys(severityColors).map(level => (
                                <option key={level} value={level}>
                                    {level}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="md:col-span-3 flex justify-end gap-3 pt-2">

                        {editId !== null && (
                            <button
                                type="button"
                                onClick={resetForm}
                                className="border border-gray-600 px-5 py-2 rounded"
                            >
                                Cancel
                            </button>
                        )}

                        <button
                            type="submit"
                            className={`${
                                editId !== null ? 'bg-yellow-400' : 'bg-neon'
                            } text-darker font-bold px-6 py-2 rounded hover:bg-white`}
                        >
                            {editId !== null
                                ? 'Update Incident'
                                : 'Add Incident'}
                        </button>
                    </div>

                </form>

                {error && (
                    <p role="alert" className="text-red-400 text-sm mt-4">
                        {error}
                    </p>
                )}

                {message && (
                    <p role="status" className="text-neon text-sm mt-4">
                        {message}
                    </p>
                )}

            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-6">

                <input
                    type="search"
                    aria-label="Search incidents"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search title, category or severity..."
                    className="w-full sm:w-80 bg-dark border border-gray-700 rounded px-4 py-2 text-white focus:outline-none focus:border-neon text-sm"
                />

                <span className="text-gray-400 text-sm font-mono">
                    {filtered.length} / {incidents.length} Incidents
                </span>

            </div>

            <div className="bg-dark border border-gray-800 rounded-xl overflow-hidden shadow-2xl">

                <div className="overflow-x-auto">

                    <table className="w-full text-left text-sm">

                        <thead className="bg-gray-900 border-b border-gray-800 text-gray-300 uppercase text-xs">
                            <tr>
                                <th className="p-4">ID</th>
                                <th className="p-4">Threat Description</th>
                                <th className="p-4">Category</th>
                                <th className="p-4">Severity</th>
                                <th className="p-4 text-center">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-800">

                            {filtered.map(item => (
                                <tr
                                    key={item.id}
                                    className="hover:bg-gray-900/60"
                                >

                                    <td className="p-4 text-gray-400 font-mono text-xs">
                                        #{item.id}
                                    </td>

                                    <td className="p-4 font-semibold">
                                        {item.title}
                                    </td>

                                    <td className="p-4 text-neon">
                                        {item.category}
                                    </td>

                                    <td className="p-4">
                                        <span className={`px-2.5 py-1 text-xs rounded-full border ${severityColors[item.severity]}`}>
                                            {item.severity}
                                        </span>
                                    </td>

                                    <td className="p-4">
                                        <div className="flex justify-center gap-2">

                                            <button
                                                onClick={() => editIncident(item.id)}
                                                className="px-3 py-1 border border-yellow-500/50 text-yellow-400 rounded hover:bg-yellow-500 hover:text-black text-xs"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => deleteIncident(item.id)}
                                                className="px-3 py-1 border border-red-500/50 text-red-400 rounded hover:bg-red-500 hover:text-white text-xs"
                                            >
                                                Delete
                                            </button>

                                        </div>
                                    </td>

                                </tr>
                            ))}

                            {filtered.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="p-8 text-center text-gray-500"
                                    >
                                        No matching threat records found.
                                    </td>
                                </tr>
                            )}

                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
}