import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { EB_Garamond, IBM_Plex_Mono, IM_Fell_Double_Pica } from 'next/font/google';
import Contents from './Contents';
import CopyButton from './CopyButton';
import {
  commitCode,
  folderTree,
  inventoryPageCode,
  navigationSpecCode,
  parts,
  type Part,
  type Section,
} from './content';
import styles from './project3.module.css';

const garamond = EB_Garamond({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--book-text',
});

const fell = IM_Fell_Double_Pica({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--book-display',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--book-mono',
});

export const metadata: Metadata = {
  title: 'Your QA Automation Project: A Friendly Hands-On Guide',
  description: 'A friendly hands-on guide to UI test automation with Playwright.',
  // This page is deliberately unlinked, so keep it out of search results too.
  robots: { index: false, follow: false },
};

const [theory, repository, exercises, interview] = parts;

/* ---------- Building blocks ---------- */

function PartHeading({ part }: { part: Part }) {
  return (
    <h2 id={part.id} className={styles.partHeading}>
      <span className={styles.label}>{part.label}</span> {part.title}
    </h2>
  );
}

function SectionHeading({ section }: { section: Section }) {
  return (
    <h3 id={section.id} className={styles.sectionHeading}>
      <span className={styles.label}>{section.label}</span>{' '}
      {/* The display face draws "1" like a capital I, so figures use the text face. */}
      {section.title.split(/(#\d+)/).map((text, i) =>
        i % 2 ? (
          <span key={i} className={styles.figure}>
            {text}
          </span>
        ) : (
          text
        )
      )}
    </h3>
  );
}

function ExternalLink({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {href}
    </a>
  );
}

const arrow = <span className={styles.nowrap}>-&gt;</span>;

/* Browsers break lines after a hyphen, which would split flags such as --project.
   Keep each word of a command whole; very long words may still break on small screens. */
const SHORT = 22;

function keepWordsWhole(code: string): ReactNode {
  if (code.length <= SHORT) return <span className={styles.nowrap}>{code}</span>;
  return code.split(/( +)/).map((word, i) =>
    i % 2 ? (
      word
    ) : (
      <span key={i} className={word.length <= SHORT ? styles.nowrap : styles.longWord}>
        {word}
      </span>
    )
  );
}

function C({ children }: { children: string }) {
  return <code>{keepWordsWhole(children)}</code>;
}

const JS_TOKENS =
  /(\/\/.*)|('[^'\n]*'|"[^"\n]*"|`[^`]*`)|(\b(?:async|await|class|const|constructor|module|new|require|this)\b)/g;

function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of code.matchAll(JS_TOKENS)) {
    const kind = match[1] ? styles.comment : match[2] ? styles.string : styles.keyword;
    out.push(
      code.slice(last, match.index),
      <span key={match.index} className={kind}>
        {match[0]}
      </span>
    );
    last = match.index + match[0].length;
  }
  out.push(code.slice(last));
  return out;
}

/* JavaScript keeps its line structure and scrolls sideways. */
function Script({ code }: { code: string }) {
  return (
    <div className={`${styles.code} ${styles.script}`}>
      <pre tabIndex={0}>
        <code>{highlight(code)}</code>
      </pre>
      <CopyButton text={code} />
    </div>
  );
}

/* Terminal commands wrap, so the whole command is always visible. */
function Terminal({ code }: { code: string }) {
  const lines = code.split('\n');
  return (
    <div className={`${styles.code} ${styles.terminal}`}>
      <pre>
        <code>
          {lines.map((line, i) => (
            <span key={line} className={styles.line}>
              {keepWordsWhole(line)}
              {i < lines.length - 1 && '\n'}
            </span>
          ))}
        </code>
      </pre>
      <CopyButton text={code} />
    </div>
  );
}

function CommandRow({
  goal,
  command,
  children,
}: {
  goal: string;
  command: string;
  children: ReactNode;
}) {
  return (
    <tr>
      <th scope="row">{goal}</th>
      <td>
        <div className={styles.command}>
          <C>{command}</C>
          <CopyButton text={command} />
        </div>
      </td>
      <td>{children}</td>
    </tr>
  );
}

/* ---------- Page ---------- */

export default function Project3Page() {
  return (
    <div
      className={`${styles.book} ${garamond.variable} ${fell.variable} ${plexMono.variable}`}
    >
      <Contents parts={parts} />

      <main className={styles.page}>
        <article className={styles.article}>
          <header className={styles.titlePage}>
            <h1>Welcome to Your QA Automation Project, Devindi!</h1>
            <p>A Friendly Hands-On Guide</p>
          </header>

          <p className={styles.greeting}>
            Hey Devindi! Welcome to your UI Test Automation project.
          </p>
          <p className={styles.dropCap}>
            First, some great news: your friend Shashith has already done all the heavy lifting of
            setting up the core framework, folder structure, configuration, and GitHub Actions CI/CD
            pipeline for you! That means you don&apos;t have to waste hours struggling with
            confusing initial setups or empty folders.
          </p>
          <p>
            Your job now is much more fun and rewarding:{' '}
            <strong>
              study how this real-world framework works under the hood, and complete the hands-on
              exercises Shashith has prepared for you.
            </strong>{' '}
            By the end of this guide, you won&apos;t just have a great project on your GitHub—you
            will genuinely understand every single line of code and be ready to explain it
            confidently in your QA internship interviews!
          </p>
          <p>
            Think of this guide as your personal tutor. Take your time, read through the concepts
            step-by-step, and enjoy building your skills.
          </p>

          {/* ================= PART 1 ================= */}
          <section>
            <PartHeading part={theory} />
            <p>
              Before we look at the code, let&apos;s make sure you understand the &quot;why&quot;
              behind everything. Interviewers love candidates who understand concepts, not just
              commands.
            </p>

            <SectionHeading section={theory.sections[0]} />
            <div className={styles.compare}>
              <p>
                <strong>Manual Testing</strong> is when you, as a human, open a browser, click
                around a website, check how it looks, and hunt for unexpected bugs.
              </p>
              <p>
                <strong>Automated Testing</strong> is when we write code to control a real browser
                automatically—typing usernames, clicking buttons, and checking results in seconds.
              </p>
            </div>
            <p>
              <strong>Why do we need both?</strong> Imagine developers add a new feature to an{' '}
              <span className={styles.nowrap}>e-commerce</span> app. Before releasing it, QA
              engineers need to make sure old features (like Login and Checkout) didn&apos;t break. This is called{' '}
              <strong>Regression Testing</strong>. Running 21 tests manually across Chrome, Firefox,
              and Safari would take you 30+ minutes every single time. Playwright runs all 21 tests
              automatically in about 25 seconds!
            </p>

            <SectionHeading section={theory.sections[1]} />
            <p>
              Playwright is a modern test automation framework built by Microsoft. Software companies
              love it (and often prefer it over older tools like Selenium) for three big reasons:
            </p>
            <ul>
              <li>
                <strong>Smart Auto-Waiting:</strong> Web pages take time to load. Playwright
                automatically waits for buttons and text boxes to appear and become clickable before
                interacting with them. You never have to write messy <C>sleep(5000)</C> delays.
              </li>
              <li>
                <strong>Three Browsers Out of the Box:</strong> One single test script automatically
                runs on Chromium (Google Chrome/Edge), Firefox, and WebKit (Apple Safari).
              </li>
              <li>
                <strong>Awesome Visual Debugging:</strong> Whenever something goes wrong, Playwright
                gives you interactive HTML reports, screenshots, and a timeline so you can see the
                exact moment a test failed.
              </li>
            </ul>

            <SectionHeading section={theory.sections[2]} />
            <p>
              If an interviewer asks{' '}
              <em>&quot;How did you structure your automation framework?&quot;</em>, your proud
              answer is:{' '}
              <strong>
                &quot;I used the Page Object Model (POM) design pattern.&quot;
              </strong>
            </p>
            <p>Here is why POM is so smart:</p>
            <ul>
              <li>
                <strong>The Problem Without POM:</strong> Imagine you write 15 test files, and every
                single one directly looks for <C>#login-button</C>. If a developer changes that
                button&apos;s ID to <C>#signin-btn</C>, all 15 test files break, and you have
                to fix them one by one.
              </li>
              <li>
                <strong>The POM Solution:</strong> We organize our code into two clean folders:
                <ul>
                  <li>
                    <strong>
                      <C>pages/</C> (Page Classes):
                    </strong>{' '}
                    One JavaScript file per web page (<C>LoginPage.js</C>,{' '}
                    <C>InventoryPage.js</C>, <C>CheckoutPage.js</C>). Think of this as a
                    map of the page—it stores <em>where</em> elements are (locators) and{' '}
                    <em>what</em> actions you can do (like <C>login(username, password)</C>).
                  </li>
                  <li>
                    <strong>
                      <C>tests/</C> (Test Specs):
                    </strong>{' '}
                    Files like <C>login.spec.js</C> and <C>e2e-purchase.spec.js</C>.
                    These contain only your test steps and checks (<C>expect</C>)—zero raw CSS
                    selectors. If a button changes on the website later, you only fix it in one file
                    inside <C>pages/</C>.
                  </li>
                </ul>
              </li>
            </ul>

            <SectionHeading section={theory.sections[3]} />
            <p>
              To click a button, Playwright needs a &quot;locator&quot; (an address on the webpage):
            </p>
            <ul>
              <li className={styles.best}>
                <strong>Best Choice (data-test attributes):</strong> e.g.,{' '}
                <C>[data-test=&quot;username&quot;]</C>. Developers add these specifically for
                QA testing, so changing colors or CSS styles won&apos;t break your tests.
              </li>
              <li className={styles.good}>
                <strong>Good Choice (IDs and clean CSS classes):</strong> e.g.,{' '}
                <C>#react-burger-menu-btn</C> or <C>.shopping_cart_badge</C>.
              </li>
              <li className={styles.avoid}>
                <strong>What to Avoid (Long XPaths):</strong> e.g.,{' '}
                <C>/html/body/div[1]/div/div[2]/form/input[1]</C>. If someone adds one extra{' '}
                <C>&lt;div&gt;</C> to the page, your test breaks.
              </li>
            </ul>
          </section>

          {/* ================= PART 2 ================= */}
          <section>
            <PartHeading part={repository} />
            <p>
              Let&apos;s open up the project Shashith set up for you and see how all the pieces fit
              together.
            </p>

            <SectionHeading section={repository.sections[0]} />
            <p>
              When you open <C>playwright-automation-practice</C> in VS Code, here is what each
              folder and file does:
            </p>
            <div className={styles.tree}>
              {folderTree.map(([branch, name, comment]) => (
                <div key={name} className={styles.treeRow}>
                  <span className={styles.treeName}>
                    <span className={styles.branch}>{branch}</span>
                    <span data-folder={name.endsWith('/') || undefined}>{name}</span>
                  </span>
                  {comment && <span className={styles.treeComment}>{comment}</span>}
                </div>
              ))}
            </div>

            <SectionHeading section={repository.sections[1]} />
            <ol>
              <li>
                <strong>
                  <C>playwright.config.js</C>
                </strong>{' '}
                tells Playwright to look inside the <C>tests/</C> folder and run every{' '}
                <C>*.spec.js</C> file across 3 browsers (Chromium, Firefox, WebKit). Because
                you currently have 7 test cases running on 3 browsers, Playwright executes{' '}
                <strong>21 total test runs</strong> (7 x 3 = 21).
              </li>
              <li>
                <strong>
                  Clean Slate Per Test (<C>{'{ page }'}</C>):
                </strong>{' '}
                Every single test gets a brand-new, isolated browser tab (<C>page</C>) with
                empty cookies and an empty shopping cart. That way, one test can never accidentally
                mess up another test.
              </li>
              <li>
                <strong>
                  Shortcut Hooks (<C>test.beforeEach</C>):
                </strong>{' '}
                Look inside <C>tests/e2e-purchase.spec.js</C>. You&apos;ll see{' '}
                <C>test.beforeEach(...)</C>, which automatically logs in as{' '}
                <C>standard_user</C> before each test starts so you don&apos;t have to
                copy-paste login steps three times.
              </li>
              <li>
                <strong>
                  Web-First Assertions (<C>expect</C>):
                </strong>{' '}
                Lines like <C>await expect(page).toHaveURL(/.*inventory.html/)</C> or{' '}
                <C>await expect(inventoryPage.cartBadge).toHaveText(&apos;2&apos;)</C> are your
                checkpoints—they verify that the website actually did what it was supposed to do.
              </li>
            </ol>

            <SectionHeading section={repository.sections[2]} />
            <p>Keep this table nearby whenever you are practicing in VS Code:</p>
            <table className={styles.commands}>
              <thead>
                <tr>
                  <th scope="col">What You Want to Do</th>
                  <th scope="col">Command to Type in VS Code Terminal</th>
                  <th scope="col">What Happens</th>
                </tr>
              </thead>
              <tbody>
                <CommandRow goal="Run all tests (all 3 browsers)" command="npx playwright test">
                  Runs all 21 tests in the background and prints <C>21 passed</C>.
                </CommandRow>
                <CommandRow
                  goal="Run on Chrome only (super fast)"
                  command="npx playwright test --project=chromium"
                >
                  Runs the 7 tests on Chromium only (<C>7 passed</C>).
                </CommandRow>
                <CommandRow
                  goal="Watch the browser live"
                  command="npx playwright test --project=chromium --headed"
                >
                  Opens a real Chrome window so you can watch Playwright type and click!
                </CommandRow>
                <CommandRow goal="Open Visual UI Mode" command="npx playwright test --ui">
                  Opens an awesome interactive timeline where you can step through every click.
                </CommandRow>
                <CommandRow goal="Open the HTML Report" command="npx playwright show-report">
                  Opens the full pass/fail test report in your web browser.
                </CommandRow>
              </tbody>
            </table>
          </section>

          {/* ================= PART 3 ================= */}
          <section>
            <PartHeading part={exercises} />
            <p>
              Now it&apos;s your turn, Devindi! Shashith built the foundation, and these 4 fun
              exercises will teach you how to run, debug, extend, and push your own code to GitHub.
            </p>

            <SectionHeading section={exercises.sections[0]} />
            <ol>
              <li>
                Install <strong>Node.js (LTS)</strong> from{' '}
                <ExternalLink href="https://nodejs.org" /> (just click Next {arrow} Next {arrow} Finish).
              </li>
              <li>
                Install <strong>Visual Studio Code</strong> from{' '}
                <ExternalLink href="https://code.visualstudio.com" />.
              </li>
              <li>
                Open a terminal or Command Prompt and check that Node is ready:
                <Terminal code={'node -v\nnpm -v'} />
              </li>
            </ol>

            {/* Exercise 1 */}
            <SectionHeading section={exercises.sections[1]} />
            <ol>
              <li>
                Open VS Code, press <kbd>Ctrl + ~</kbd> to open the terminal at the bottom, and
                download your repository:
                <Terminal
                  code={
                    'git clone https://github.com/Devijaya/playwright-automation-practice.git\ncd playwright-automation-practice'
                  }
                />
              </li>
              <li>
                Install the project packages and Playwright&apos;s browsers:
                <Terminal code={'npm install\nnpx playwright install'} />
              </li>
              <li>
                Launch Playwright&apos;s <strong>Visual UI Mode</strong> so you can see the magic in
                action:
                <Terminal code="npx playwright test --ui" />
                <p>
                  <em>
                    (Click the little green play triangle next to <C>login.spec.js</C> or{' '}
                    <C>e2e-purchase.spec.js</C> in the window that pops up. Click on each step
                    to see what the webpage looked like at that exact millisecond!)
                  </em>
                </p>
              </li>
            </ol>

            <div className={styles.challenge}>
              <h4>The &quot;Break It to Learn It&quot; Challenge:</h4>
              <ol>
                <li>
                  Open <C>pages/LoginPage.js</C> in VS Code.
                </li>
                <li>
                  Change{' '}
                  <code className={styles.lineCode}>
                    this.loginButton = page.locator(&apos;[data-test=&quot;login-button&quot;]&apos;);
                  </code>{' '}
                  to{' '}
                  <code className={styles.lineCode}>
                    this.loginButton = page.locator(&apos;[data-test=&quot;wrong-button&quot;]&apos;);
                  </code>{' '}
                  and press <kbd>Ctrl + S</kbd> to save.
                </li>
                <li>
                  Run <C>npx playwright test --project=chromium</C> in the terminal.
                </li>
                <li>
                  Watch how all 7 Chromium tests fail—and notice how Playwright waits for its timeout
                  and then points you straight to <C>await this.loginButton.click()</C> inside{' '}
                  <C>LoginPage.js</C>! That&apos;s the power of POM: one broken locator fails
                  cleanly in one shared Page class.
                </li>
                <li>
                  Change it back to <C>[data-test=&quot;login-button&quot;]</C>, save (
                  <kbd>Ctrl + S</kbd>), and run{' '}
                  <C>npx playwright test --project=chromium</C> again to see all 7 tests turn
                  green.
                </li>
              </ol>
            </div>

            {/* Exercise 2 */}
            <SectionHeading section={exercises.sections[2]} />
            <p>
              Let&apos;s add two brand-new, realistic test cases to your framework using a proper Git
              feature branch—just like a real QA engineer working on a team.
            </p>

            <h4>Step 1: Create Your Feature Branch</h4>
            <p>In the VS Code terminal, run:</p>
            <Terminal code="git checkout -b feat/product-details-and-logout" />

            <h4>
              Step 2: Add New Actions to <C>pages/InventoryPage.js</C>
            </h4>
            <p>
              Open <C>pages/InventoryPage.js</C>. We are going to add locators and helper
              methods for clicking on a product title and logging out via the side menu. Update{' '}
              <C>pages/InventoryPage.js</C> so it looks like this:
            </p>
            <Script code={inventoryPageCode} />

            <h4>
              Step 3: Create Your New Test File <C>tests/navigation-and-logout.spec.js</C>
            </h4>
            <ol>
              <li>
                Right-click the <C>tests/</C> folder in VS Code {arrow} click{' '}
                <strong>New File</strong> {arrow} name it <C>navigation-and-logout.spec.js</C>.
              </li>
              <li>
                Paste this code containing two new test cases (<C>TC_AUTO_08</C> and{' '}
                <C>TC_AUTO_09</C>):
              </li>
            </ol>
            <Script code={navigationSpecCode} />

            <h4>Step 4: Run Your Expanded Suite!</h4>
            <p>In the terminal, run:</p>
            <Terminal code="npx playwright test" />
            <p>
              Awesome! You now have{' '}
              <strong>9 test cases running across 3 browsers = 27 automated test runs!</strong>
            </p>

            {/* Exercise 3 */}
            <SectionHeading section={exercises.sections[3]} />
            <ol>
              <li>
                Run <C>npx playwright show-report</C> to open your shiny new HTML report
                showing <strong>All 27 passing tests</strong>.
              </li>
              <li>
                Take a full-screen screenshot of the report and save it over{' '}
                <C>playwright-report-results.png</C> in your project root folder.
              </li>
              <li>
                Open <C>README.md</C> and add <C>TC_AUTO_08</C> and{' '}
                <C>TC_AUTO_09</C> to the Automated Test Coverage table (and update{' '}
                <C>21 Executions</C> to <C>27 Executions</C> so your documentation
                matches your code).
              </li>
            </ol>

            {/* Exercise 4 */}
            <SectionHeading section={exercises.sections[4]} />
            <ol>
              <li>
                Save all files (<strong>File {arrow} Save All</strong>), then commit and push your
                branch in the VS Code terminal:
                <Terminal code={commitCode} />
              </li>
              <li>
                Open your repository on GitHub (
                <ExternalLink href="https://github.com/Devijaya/playwright-automation-practice" />
                ).
              </li>
              <li>
                You&apos;ll see a yellow <strong>Compare &amp; pull request</strong> button—click it,
                then click <strong>Create pull request</strong>.
              </li>
              <li>
                Watch the GitHub Actions check run your 27 tests automatically on GitHub&apos;s
                servers! Once the checkmark turns green, click <strong>Merge pull request</strong>{' '}
                {arrow} <strong>Confirm merge</strong>.
              </li>
            </ol>
          </section>

          {/* ================= PART 4 ================= */}
          <section>
            <PartHeading part={interview} />
            <p>
              When an interviewer asks{' '}
              <em>&quot;Tell me about your UI automation project&quot;</em>, smile and walk them
              through these four points:
            </p>
            <ol className={styles.pitch}>
              <li>
                <strong>Architecture:</strong>{' '}
                <span>
                  &quot;I built a cross-browser UI test automation framework for an{' '}
                  <span className={styles.nowrap}>e-commerce</span> web app using Playwright and JavaScript, structured with the Page Object Model (POM)
                  pattern.&quot;
                </span>
              </li>
              <li>
                <strong>Clean Code Structure:</strong>{' '}
                <span>
                  &quot;I separated element locators and reusable actions into Page classes (
                  <C>LoginPage</C>, <C>InventoryPage</C>, <C>CheckoutPage</C>)
                  under <C>pages/</C>, while keeping test flows and web-first assertions inside
                  modular spec files under <C>tests/</C>.&quot;
                </span>
              </li>
              <li>
                <strong>Test Coverage:</strong>{' '}
                <span>
                  &quot;The suite covers positive and negative authentication, dynamic price sorting,
                  cart badge updates, product detail navigation, checkout validation, and session
                  logout—executing 27 automated runs across Chromium, Firefox, and WebKit.&quot;
                </span>
              </li>
              <li>
                <strong>CI/CD &amp; Reporting:</strong>{' '}
                <span>
                  &quot;Every push and pull request triggers a GitHub Actions workflow that runs the
                  full suite in Ubuntu and uploads the HTML test report.&quot;
                </span>
              </li>
            </ol>
          </section>

          <p className={styles.farewell}>
            You&apos;ve got everything you need, Devindi—now dive in, experiment, and have fun with
            it!
          </p>
        </article>
      </main>
    </div>
  );
}
