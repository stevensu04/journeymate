import { $, $$, esc, nights, prettyRange, untilText, plural, currentParams, legal } from '../utils.js';
import * as store from '../store.js';
import { toast } from '../ui/toast.js';
import { confirmSheet } from '../ui/sheet.js';
import { openReviewSheet } from '../ui/review-sheet.js';
import { stars } from '../ui/stars.js';
import { render } from '../router.js';

const FILTERS = ['upcoming', 'completed', 'canceled'];

function card(t, isNext) {
    const status = store.tripStatus(t);
    const review = status === 'completed' ? store.getReview('trip', t.id) : null;
    const n = nights(t.start, t.end);
    return `
        <article class="trip-card ${isNext ? 'next' : ''}" data-id="${esc(t.id)}">
            <button class="trip-open" data-action="view" aria-label="Open your ${esc(t.city)} trip">
                <span class="trip-title">${esc(t.city)}</span>
                <span class="trip-dates">${prettyRange(t.start, t.end)} · ${plural(n, 'night')}</span>
            </button>
            <div class="trip-cta">
                ${status === 'upcoming' ? `<span class="trip-when">${untilText(t.start, t.end)}</span>` : ''}
                ${status === 'completed'
                    ? (review ? `<span class="trip-rated">${stars(review.rating, { size: 'sm' })}</span>`
                              : `<button class="chip-btn" data-action="rate">Rate trip</button>`)
                    : ''}
            </div>
            <button class="card-x" title="Remove" aria-label="Remove ${esc(t.city)}" data-action="delete">×</button>
        </article>
    `;
}

const WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const HEADLINES = { upcoming: 'coming up', completed: 'behind you', canceled: 'called off' };

export function home() {
    const current = FILTERS.includes(currentParams().f) ? currentParams().f : 'upcoming';
    const list = store.trips()
        .filter(t => store.tripStatus(t) === current)
        .sort((a, b) => current === 'upcoming' ? a.start.localeCompare(b.start) : b.start.localeCompare(a.start));
    const todo = store.reviewTodo().length;

    return {
        html: `
            <section class="center">
                <div class="topbar">
                    <div class="wordmark">Journey<em>Mate</em></div>
                    <button class="topbar-btn" id="newTripBtn">New trip</button>
                </div>
                <p class="kicker">MyJourney</p>
                <h1 class="h1">${WORDS[list.length] || list.length} ${list.length === 1 ? 'trip' : 'trips'} <em>${HEADLINES[current]}.</em></h1>

                <div class="segmented" role="tablist">
                    ${FILTERS.map(f => `<button class="seg ${f === current ? 'active' : ''}" role="tab" aria-selected="${f === current}" data-filter="${f}">${f.charAt(0).toUpperCase() + f.slice(1)}</button>`).join('')}
                </div>

                <div id="tripList" class="trip-list">
                    ${list.map((t, i) => card(t, current === 'upcoming' && i === 0)).join('') || `
                        <div class="empty">
                            <p>No ${current} trips.</p>
                            ${current === 'upcoming' ? '<a class="btn sm" href="#/dates">Plan a trip</a>' : ''}
                        </div>`}
                </div>

                ${todo && current !== 'canceled' ? `
                <a class="nudge" href="#/reviews">
                    <span><b>${plural(todo, 'place')}</b> waiting for your review · earn tokens</span>
                    <span class="chev" aria-hidden="true">→</span>
                </a>` : ''}
                ${legal()}
            </section>
        `,
        bind() {
            $$('.segmented .seg').forEach(btn => {
                btn.onclick = () => location.replace('#/home?f=' + btn.dataset.filter);
            });

            $('#tripList').addEventListener('click', async (e) => {
                const id = e.target.closest('.trip-card')?.dataset.id;
                if (!id) return;
                const t = store.getTrip(id);
                if (e.target.closest('[data-action="view"]')) {
                    location.hash = '#/planner?t=' + encodeURIComponent(id);
                } else if (e.target.closest('[data-action="rate"]')) {
                    openReviewSheet('trip', id);
                } else if (e.target.closest('[data-action="delete"]')) {
                    if (!await confirmSheet(`Remove your ${t.city} trip and its expenses?`, { title: 'Remove trip', confirmLabel: 'Remove', danger: true })) return;
                    store.deleteTrip(id);
                    toast('Trip removed');
                    render();
                }
            });

            $('#newTripBtn').onclick = () => { location.hash = '#/dates'; };
        }
    };
}
