import { $, $$, legal } from '../utils.js';
import * as store from '../store.js';
import { toast } from '../ui/toast.js';

export function login() {
    return {
        html: `
            <section class="card center auth-card" aria-labelledby="loginTitle">
                <div class="brand">
                    <p class="kicker">Trip planner</p>
                    <h1 class="brand-title">Journey<em>Mate</em></h1>
                    <p class="brand-sub">Plan less, <em>experience more.</em></p>
                </div>

                <h2 class="title" id="loginTitle" hidden>Sign in</h2>

                <form id="loginForm" autocomplete="on">
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input id="email" name="email" class="input" type="email" placeholder="your.email@example.com" autocomplete="email" required />
                    </div>
                    <div class="form-group">
                        <label for="password">Password</label>
                        <input id="password" name="password" class="input" type="password" placeholder="••••••••" autocomplete="current-password" required minlength="4" />
                    </div>
                    <p class="forgot"><a href="#" class="link" id="forgotLink">Forgot password?</a></p>
                    <button class="btn split" type="submit"><span>Sign in</span><span aria-hidden="true">→</span></button>
                </form>

                <div class="actions two">
                    <button class="btn outline" data-social aria-label="Continue with Google">Google</button>
                    <button class="btn outline" data-social aria-label="Continue with Facebook">Facebook</button>
                </div>

                <p class="helper" style="margin-top:22px">No account? <a href="#/signup" class="link">Sign up</a></p>
                <p class="helper"><button class="link-btn" id="demoBtn">Just looking? Try the demo →</button></p>
                ${legal()}
            </section>
        `,
        bind() {
            const form = $('#loginForm');
            form.onsubmit = (e) => {
                e.preventDefault();
                store.login(form.email.value.trim());
                location.hash = '#/home';
            };
            $('#forgotLink').onclick = (e) => {
                e.preventDefault();
                toast('Demo: a reset link would be emailed to you.');
            };
            $$('[data-social]').forEach(b => { b.onclick = () => toast('Social sign-in is mocked in this prototype.'); });
            $('#demoBtn').onclick = () => {
                store.login('demo@journeymate.app', 'Demo Traveler');
                location.hash = '#/home';
            };
        }
    };
}

export function signup() {
    return {
        html: `
            <section class="card center auth-card" aria-labelledby="signupTitle">
                <p class="kicker">Takes less than a minute</p>
                <h2 class="h1" id="signupTitle" style="margin-bottom:22px">Create an <em>account.</em></h2>
                <form id="signupForm">
                    <div class="form-group">
                        <label for="name">Name</label>
                        <input id="name" class="input" placeholder="Ada Lovelace" autocomplete="name" required />
                    </div>
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input id="email" type="email" class="input" placeholder="you@example.com" autocomplete="email" required />
                    </div>
                    <div class="row two">
                        <div class="form-group">
                            <label for="password">Password</label>
                            <input id="password" type="password" class="input" placeholder="Create a password" autocomplete="new-password" minlength="4" required />
                        </div>
                        <div class="form-group">
                            <label for="confirm">Confirm</label>
                            <input id="confirm" type="password" class="input" placeholder="Repeat password" autocomplete="new-password" minlength="4" required />
                        </div>
                    </div>
                    <p class="form-error" id="signupError" role="alert" hidden></p>
                    <button class="btn" type="submit">Create account</button>
                    <p class="helper">Already have an account? <a class="link" href="#/login">Sign in</a></p>
                </form>
                ${legal()}
            </section>
        `,
        bind() {
            const form = $('#signupForm');
            const err = $('#signupError');
            form.onsubmit = (e) => {
                e.preventDefault();
                if (form.password.value !== form.confirm.value) {
                    err.textContent = 'Passwords do not match.';
                    err.hidden = false;
                    form.confirm.focus();
                    return;
                }
                store.login(form.email.value.trim(), form.name.value.trim());
                location.hash = '#/home';
            };
        }
    };
}
