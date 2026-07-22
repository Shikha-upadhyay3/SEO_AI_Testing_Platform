import { useState } from 'react';

function AuditForm() {
    const [url, setUrl] = useState('');

    function handleAudit(e) {
    e.preventDefault();
    alert('Scanning: ' + (url || '(no URL entered)'));
    }

    return (
    <div>
        <form className="audit-box" onSubmit={handleAudit}>
        <input
            type="text"
            placeholder="Example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
        />
        <button type="submit">Audit</button>
        </form>
        <p className="hint">Enter a URL address and get a free website analysis!</p>
    </div>
    );
}

export default AuditForm;