import { Icon } from '../art/Icon'
import { courses } from '../curriculum/fullCourses'
import { useCourse } from './Course'

export default function About() {
  const { course } = useCourse()
  const { name, edition, source, prefix, home, first, intro, credits } = courses[course]
  const sql = course === 'cs50sql'
  const web = course === 'cs50w'
  const scratch = course === 'cs50s'
  const games = course === 'cs502d'
  const cs50 =
    games ||
    course === 'cs50x' ||
    course === 'cs50p' ||
    sql ||
    web ||
    scratch ||
    course === 'cs50ai' ||
    course === 'cs50r' ||
    course === 'cs50cyber'
  return (
    <article className="page review-page about">
      <h1>About CS Learn Hub</h1>
      <p className="lead">
        A free, independent place to try out computer science. Start anywhere, change your mind and stop
        whenever you like.
      </p>
      <section className="review-card data-body">
        <div className="review-top">
          <Icon id={first} />
          <h2>Try a small experiment</h2>
        </div>
        <p>
          {intro && `${intro} `}Try predicting what will change before you press a button. A hint can
          point you in a new direction. After a worked solution, try a different problem in Review.
        </p>
        <details className="lesson-notes">
          <summary>How the experiments work</summary>
          {games && (
            <p>
              Game Development Studio runs Lua examples in a disposable worker. The LÖVE preview uses
              original scenes in a separate browser frame. Run downloads the engines from jsDelivr. Local
              notes, game settings and source stay on this device. Test your own projects with LÖVE 11.5
              and follow Harvard’s submission instructions.
            </p>
          )}
          {scratch && (
            <p>
              Creative Coding Studio offers a selection of blocks and original artwork. Run Scratch
              downloads the{' '}
              <a href="https://github.com/scratchfoundation/scratch-editor">Scratch runtime</a> from
              jsDelivr. Sound blocks also use Scratch Audio from esm.sh. These sites receive download
              requests. Your project runs in a temporary browser sandbox. Use the{' '}
              <a href="https://scratch.mit.edu/projects/editor/">full Scratch editor</a> for other
              blocks, costumes and extensions. Save a copy of your work and follow Harvard’s project
              instructions to submit independently.
            </p>
          )}
          {course === 'cs50r' && (
            <p>
              Data Science Studio uses fictional datasets. Run R and Test result download
              <a href="https://docs.r-wasm.org/webr/"> webR</a> from jsDelivr and any required packages
              from the webR repository. These sites receive download requests. Code runs in a temporary
              browser sandbox. Use only public examples, review restored scripts before running them and
              export a copy before switching devices. Check packages and render reports locally in
              RStudio. Official submission is separate.
            </p>
          )}
          {course === 'cs50cyber' && (
            <p>
              Cyber Defense Lab uses fictional city records. It never scans devices or needs passwords.
              Practice reports stay on this device. Official assignments and project assessment are
              separate.
            </p>
          )}
          {course === 'cs50ai' && (
            <p>
              AI Lab uses small interactive models and isolated Python checks. The language examples use
              synthetic scores. The separate download runs library experiments on your computer. Browser
              progress cannot certify independent project work.
            </p>
          )}
          {web && (
            <p>
              Web Studio previews a limited set of HTML and CSS in a sandbox. Python, SQLite and QuickJS
              run locally in disposable workers. JavaScript uses a small model of page elements and click
              events. Git, Django, release plans, network requests and server capacity are simulations.
              Running a project here never publishes it. Your portfolio saves edits on this device.
              Review downloaded code before running it outside the studio.
            </p>
          )}
          {sql && (
            <p>
              SQL Detective runs SQLite in a temporary browser worker using sql.js. Each run starts with
              a fresh database. SQL checks also use changed records. The notebook and original project
              save separate drafts on this device. CSV previews stay local. Server dialects, permissions,
              locking and replication use examples and simulations. The optional Python client runs
              separately with your own SQLite driver.
            </p>
          )}
          {course === 'cs50p' && (
            <p>
              In CS50P you can step through recorded Python examples and write programs and tests from
              scratch. Coding challenges and the Python workshop run CPython 3.12 in this browser with
              temporary files and a limited standard library. Network replies are supplied examples. The
              local test runner uses plain assertions. Edits are saved separately from exercise results.
            </p>
          )}
          {course === 'cs50x' && (
            <>
              <p>
                C exercises model selected instructions, compiler messages and memory limits. Coding labs
                run Python 3.12 and SQLite locally in temporary workspaces. Project workbench saves your
                Python draft separately from Pocket studio.
              </p>
              <p>
                HTML and CSS run in a restricted preview. JavaScript coding tasks use QuickJS with a
                small model of the page. Flask requests are simulated. The AI examples use small local
                datasets and written reports. No chat or model service is involved.
              </p>
            </>
          )}
          <p>
            The project checks examples and changes you make. You decide whether your explanation and
            design meet your goal. A completed lesson records practice. It cannot tell you everything you
            understand.
          </p>
        </details>
        <p>
          Work stays in this browser profile. Other people using it can read your entries. Use invented
          examples and keep personal information out of projects.{' '}
          <a href={`${prefix}/data`}>See, save or clear your data</a>.{' '}
          <a href="/practice/#privacy">How visits are counted</a>.
        </p>
      </section>
      <section className="review-card data-body">
        <h2>Course and credits</h2>
        {cs50 ? (
          <>
            <p>
              This path follows the{' '}
              <a href={sql || web || scratch || games ? source : `${source}syllabus/`}>
                {edition} {sql || web || scratch || games ? 'course' : 'syllabus'}
              </a>{' '}
              by {sql && 'Carter Zenke, '}
              {games && 'Colton Ogden, '}
              {(web || scratch) && 'Brian Yu, '}David J. Malan and the CS50 team at Harvard University.
              Explore links to the official material for each subject. The Hub has its own explanations,
              experiments, examples and pixel art.
            </p>
            <p>
              This independent project has no Harvard affiliation or endorsement. It offers no course
              credit or certificate. If you take CS50, do your own assignments and read its{' '}
              <a href={`${source}honesty/`}>academic honesty policy</a>.
            </p>
            <p>
              The <a href={`${source}license/`}>{name} licence</a> links to{' '}
              <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a> for course
              material. The app and its original activities are separate.
            </p>
          </>
        ) : (
          <p>{source ? <a href={source}>{edition}</a> : edition}</p>
        )}
        {credits && <p>{credits}</p>}
        <p>
          The interface uses DM Sans, JetBrains Mono and Lucide icons.{' '}
          <a href="/third-party.txt">Third-party notices</a> include their credits and software licences.
        </p>
      </section>
      <div className="actions">
        <a href={`${prefix}/explore`} className="primary">
          Find a question
        </a>
        <a href={home} className="secondary">
          Return to learning
        </a>
      </div>
    </article>
  )
}
