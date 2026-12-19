import { PostLink } from "@/components/blog/post-link";
import type { Article } from "@/lib/blog";

export const post: Article = {
  category: "Front desk",
  coverAlt:
    "Two strands of light pass each other three times without touching, then meet at one bright point.",
  description:
    "What a caller hears when you are closed decides whether a new patient leaves a message or tries the next practice. Here is a script to record today.",
  intro: (
    <>
      <p>
        A closed-hours greeting has five jobs, in this order: say what to do in
        an emergency, name the practice, say when you open, tell the caller
        exactly what to leave, and say when you will call back. Read at a calm
        pace, all five fit in under thirty seconds.
      </p>
      <p>
        Many greetings stop after the first two. The caller learns that they
        reached the right place and nothing about what happens next. A patient
        of ten years will leave a message anyway. A new patient has the next
        practice’s number on the same screen.
      </p>
    </>
  ),
  keyPoints: [
    "Put the emergency instruction first, in one sentence.",
    "Say when you open next and when the caller will hear back. A promise with a time in it gets a message left.",
    "Ask for three things only: a name, a number, and whether the caller is a new patient.",
    "Give a way to finish without waiting for you: the request page on your website.",
    "Record a second version for weekends and holidays, and call your own number once a month to hear it.",
  ],
  nexus: (
    <>
      <p>
        The best closed-hours greeting still asks a new patient to wait until
        morning. Avalon Nexus is built so the greeting can end with something
        better: a page on your own website where the patient takes an open time
        tonight, and your staff confirm it when they come in.
      </p>
      <p>
        Nexus is coming soon. See{" "}
        <a href="/nexus">what a patient sees when they book</a>, or{" "}
        <a href="/waitlist">join the waitlist</a>.
      </p>
    </>
  ),
  questions: [
    {
      answer:
        "Short enough that a caller hears every part before losing patience. Aim for under thirty seconds at a calm pace: the emergency line, the practice name, when you open, what to leave, and when you will call back. Time your own greeting. If it runs long, cut the list of hours and the menu options first.",
      question: "How long should a medical office voicemail greeting be?",
    },
    {
      answer:
        "Ask only whether they are a new patient, plus a name and a number. A voicemail can be heard by anyone who plays it back, so a detailed reason is better taken on the return call. Ask your counsel what your practice should invite callers to leave in a message.",
      question:
        "Should the greeting ask new patients to say why they are calling?",
    },
    {
      answer:
        "Yes, because the promise changes. On a weeknight you can say you will call back the next morning. On a Friday night or before a holiday, name the day you reopen, so the caller knows how long the wait is and can choose the request page on your website instead.",
      question: "Do we need a different greeting for weekends and holidays?",
    },
    {
      answer:
        "After the emergency instruction, the one thing it should never leave out is when the caller will hear back. Without a time, a new patient has no reason to leave a message and every reason to try the next practice on the list. Name the time, then make sure one person owns the morning callbacks.",
      question: "What should an after-hours greeting never leave out?",
    },
  ],
  sections: [
    {
      content: (
        <>
          <p>
            Three kinds of people call a practice after it closes. A patient you
            know has a question that can wait. Someone has a problem that cannot
            wait. And a person who has never been in looked you up after work,
            because that is when they had time.
          </p>
          <p>
            The greeting has to serve all three in one breath, and the third is
            the easiest to lose. They owe you nothing yet. Whether they leave a
            message depends on whether the greeting tells them it will be worth
            it. What happens to that message the next morning is its own
            subject:{" "}
            <PostLink to="missed-new-patient-calls-callback-routine">
              a callback routine for missed new-patient calls
            </PostLink>{" "}
            covers it.
          </p>
        </>
      ),
      id: "who-is-calling",
      title: "Who calls when you are closed",
    },
    {
      content: (
        <>
          <div className="blog-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Part</th>
                  <th scope="col">Why it is there</th>
                  <th scope="col">Words</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">1. Emergency</th>
                  <td data-label="Why it is there">
                    The caller who cannot wait needs to hear it before anything
                    else.
                  </td>
                  <td data-label="Words">
                    “If this is a medical emergency, hang up and call 911.”
                  </td>
                </tr>
                <tr>
                  <th scope="row">2. Who you are</th>
                  <td data-label="Why it is there">
                    Confirms they reached the right place.
                  </td>
                  <td data-label="Words">“You’ve reached [practice].”</td>
                </tr>
                <tr>
                  <th scope="row">3. When you open</th>
                  <td data-label="Why it is there">
                    Tells the caller how long the wait is.
                  </td>
                  <td data-label="Words">
                    “We’re closed now and open again at [time] on [day].”
                  </td>
                </tr>
                <tr>
                  <th scope="row">4. What to leave</th>
                  <td data-label="Why it is there">
                    A short, exact ask gets a usable message.
                  </td>
                  <td data-label="Words">
                    “Please leave your name, your number, and whether you’re a
                    new patient.”
                  </td>
                </tr>
                <tr>
                  <th scope="row">5. What happens next</th>
                  <td data-label="Why it is there">
                    A time makes the message worth leaving. The web address lets
                    them finish tonight.
                  </td>
                  <td data-label="Words">
                    “We return every message by [time]. You can also request a
                    visit any time at [web address].”
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Keep the order. The emergency line loses its point at the end, and
            the callback time is the last thing the caller should hear before
            the tone.
          </p>
        </>
      ),
      id: "five-parts",
      title: "The five parts, in order",
    },
    {
      content: (
        <>
          <h3>Weeknights</h3>
          <blockquote>
            <p>
              “If this is a medical emergency, hang up and call 911. You’ve
              reached [practice]. We’re closed now and open again at [time]
              tomorrow. Please leave your name, your number, and whether you’re
              a new patient, and we’ll call you back by [time] tomorrow morning.
              You can also request a visit any time at [web address].”
            </p>
          </blockquote>
          <h3>Weekends and holidays</h3>
          <blockquote>
            <p>
              “If this is a medical emergency, hang up and call 911. You’ve
              reached [practice]. We’re closed until [day] at [time]. Please
              leave your name, your number, and whether you’re a new patient,
              and we’ll call you back on [day] morning. To request a visit
              before then, go to [web address].”
            </p>
          </blockquote>
          <p>
            Have the person with the calmest voice record it, in a quiet room,
            reading from the page. Say the web address slowly, and spell it if
            it is easy to mishear.
          </p>
        </>
      ),
      id: "script",
      title: "A script to record today",
    },
    {
      content: (
        <>
          <p>Every extra sentence pushes the callback promise further away.</p>
          <ul>
            <li>
              <strong>The full week of hours.</strong> Say when you open next.
              The rest is on your website.
            </li>
            <li>
              <strong>A menu of options.</strong> After hours there is nobody
              behind the numbers.
            </li>
            <li>
              <strong>The fax number and the mailing address.</strong> The
              people who need them know where to look.
            </li>
            <li>
              <strong>“Your call is important to us.”</strong> The callback time
              says it better.
            </li>
            <li>
              <strong>Medical advice of any kind,</strong> beyond the emergency
              line.
            </li>
            <li>
              <strong>A request for health details.</strong> You do not know who
              will play the message back.
            </li>
          </ul>
        </>
      ),
      id: "leave-out",
      title: "What to leave out",
    },
    {
      content: (
        <>
          <p>
            The greeting makes a promise, and the morning has to keep it. Give
            one person these four steps before the phones open.
          </p>
          <ol>
            <li>Play every message and write each one on the request list.</li>
            <li>Call new patients back first.</li>
            <li>
              Note the time of each callback beside the time you promised.
            </li>
            <li>
              Tell the office manager about any morning the promise was missed.
            </li>
          </ol>
          <p>
            Once a month, call your own number from a cell phone after closing.
            Time the greeting. Listen as someone who has never been in. Then
            check that the holiday version is ready for the next day you are
            shut. If the gap between message and callback keeps growing,{" "}
            <PostLink to="stop-losing-new-patients-to-phone-tag">
              measure it for a week
            </PostLink>{" "}
            before changing anything else.
          </p>
        </>
      ),
      id: "keep-the-promise",
      title: "Keep the promise the greeting makes",
    },
  ],
  seoTitle: "What a Closed-Hours Voicemail Greeting Should Say",
  slug: "closed-hours-voicemail-greeting",
  title: "What your closed-hours voicemail greeting should say",
};
