class Repo extends HTMLElement {
    static get observedAttributes() {
        return ['repo', 'view'];
    }
    constructor() {
        super();
        this.repoData = null;
    }

    connectedCallback() {
        const saved = localStorage.getItem('repo-view') || 'compact';
        if (saved && !this.hasAttribute('view')) {
            this.setAttribute('view', saved);
        }
        const select = document.getElementById('repo-view-select');
        if (select) {
            select.value = this.getAttribute('view');
            select.addEventListener('change', (e) => {
                localStorage.setItem('repo-view', e.target.value);
                this.setAttribute('view', e.target.value);
            });
        }
        this.renderStatus('Loading repo...', 'muted');
        this.fetchRepo();
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue === newValue) {
            return;
        }
        if (name === 'view' && this.repoData) {
            this.render();
        }
        if (name === 'repo' && this.isConnected) {
            this.renderStatus('Loading repo...', 'muted');
            this.fetchRepo();
        }
    }

    renderStatus(msg, className, canRetry = false) {
        const p = document.createElement('p');
        if (className) {
            p.className = className;
        }
        p.textContent = msg;
        const nodes = [p];

        if (canRetry) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = 'Retry';
            btn.addEventListener('click', () => {
                this.renderStatus('Loading repo...', 'muted');
                this.fetchRepo();
            });
            nodes.push(btn);
        }
        this.replaceChildren(p);
    }

    async fetchRepo() {
        const repo = this.getAttribute('repo');
        if (!repo) {
            this.renderStatus('Repo is private, as it is coursework', 'muted');
            return;
        }

        try {
            const response = await fetch(`https://api.github.com/repos/${repo}`);
            if (!response.ok) {
                throw new Error(`GitHub returned status ${response.status}`);
            }
            this.repoData = await response.json();
            this.render();
        }
        catch (error) {
            this.renderStatus('Could not load GitHub stats. Please try again.', 'error', true);
        }
    }

    render() {
        const data = this.repoData;
        const view = this.getAttribute('view') || 'compact';
        const nodes = [];
        const link = document.createElement('a');
        link.href = data.html_url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = `${data.full_name} on GitHub`;

        const update = new Date(data.pushed_at).toLocaleDateString();
        const summary = document.createElement('p');
        summary.textContent = `Last updated: ${update}`
        nodes.push(link, summary);

        if (view === 'detailed') {
            const list = document.createElement('ul');
            const items = [
                `Primary Language: ${data.language}`,
                `Open Issues: ${data.open_issues_count}`,
            ];
            items.forEach((text) => {
                const li = document.createElement('li');
                li.textContent = text;
                list.appendChild(li);
            });
            nodes.push(list);
        }
        this.replaceChildren(...nodes);
    }
}
customElements.define('repo-status', Repo);