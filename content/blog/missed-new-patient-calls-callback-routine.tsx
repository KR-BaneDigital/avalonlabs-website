import { PostLink } from "@/components/blog/post-link";
import type { Article } from "@/lib/blog";

export const post: Article = {
  category: "Front desk",
  coverAlt:
    "Three arcs of light leave a line and come back down to it. The third lands on a bright point.",
  description:
    "A missed call from a new patient is a visit waiting to be booked. Use this three-attempt callback routine, with scripts, so none are forgotten.",
  intro: (
    <>
      <p>
        A good callback routine for a missed new-patient call has four parts.
        Try first within the hour. Leave a message that lets the patient finish
        without calling you back. Try three times over two working days, at
        different times of day. Write every attempt on one list that one person
        owns.
      </p>
      <p>
        None of that is difficult. It fails in most offices because it lives in
        people’s heads, and the morning rush empties heads. This article gives
        you the routine, the words to say, and the list to keep.
      </p>
    </>
  ),
  keyPoints: [
    "Decide the routine once, so nobody has to decide it at 9 AM with a full waiting room.",
    "Three attempts over two working days, each at a different time of day, then close the request with a way back in.",
    "Every message should let the patient finish without another call: a web address, a direct line, your hours.",
    "One list, one owner each day. A request that belongs to everyone gets worked by no one.",
  ],
  nexus: (
    <>
      <p>
        Avalon Nexus is built so fewer new patients need a callback at all. A
        patient can take an open time on your website at any hour. The request
        reaches your front desk with the reason for the visit and the insurance
        details attached, on one list, and your staff confirm it.
      </p>
      <p>
        Nexus is coming soon. See{" "}
        <a href="/nexus">
          how a request travels from your website to the visit
        </a>
        , or <a href="/waitlist">join the waitlist</a>.
      </p>
    </>
  ),
  questions: [
    {
      answer:
        "As fast as your staffing allows, and to a standard you can keep every day. A workable one is within one hour during open hours, and before 9 AM on the next open morning for calls that came in overnight. Write the standard down and name who owns it each day.",
      question:
        "How fast should a practice return a missed call from a new patient?",
    },
    {
      answer:
        "Three attempts over two working days, each at a different time of day, is a routine most front desks can keep. After the third, send or leave a last message that tells the patient how to book whenever they are ready, and close the request on your list.",
      question: "How many times should we call a new patient back?",
    },
    {
      answer:
        "Say who you are, that you are returning their call, and how they can finish without calling back: your website address for requesting a visit, your direct line and your hours. Do not mention the reason for the visit or any health detail in a voicemail.",
      question: "What should a callback voicemail say?",
    },
    {
      answer:
        "Only if the patient has agreed to receive texts from you, and within the rules that apply to your practice. Ask your counsel what consent you need before texting anyone. If the patient has agreed, a short text lets them answer when they are free.",
      question:
        "Can we text a new patient who called and did not leave a message?",
    },
  ],
  sections: [
    {
      content: (
        <>
          <p>
            Ask three people at your front desk what happens to a missed call
            from an unknown number and you will likely hear three answers. One
            calls back when the phones go quiet. One waits for a voicemail. One
            assumes the first two have it.
          </p>
          <p>
            A new patient has no tie to your practice yet, so each of those gaps
            can cost a visit. A routine closes them, because it replaces a
            decision with a habit. The earlier article on{" "}
            <PostLink to="stop-losing-new-patients-to-phone-tag">
              phone tag
            </PostLink>{" "}
            shows how to count the gap. This one is what to do about each call.
          </p>
        </>
      ),
      id: "why-a-routine",
      title: "Why a routine beats good intentions",
    },
    {
      content: (
        <>
          <div className="blog-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Attempt</th>
                  <th scope="col">When</th>
                  <th scope="col">What to do</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">First</th>
                  <td data-label="When">
                    Within one hour during open hours. Before 9 AM on the next
                    open morning for overnight calls.
                  </td>
                  <td data-label="What to do">
                    Call. If there is no answer, leave the first message below.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Second</th>
                  <td data-label="When">
                    The same day, at a different time of day. If the first try
                    was mid-morning, try late afternoon.
                  </td>
                  <td data-label="What to do">
                    Call. If the patient has agreed to texts or email, send the
                    written message too.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Third</th>
                  <td data-label="When">
                    The next working day, at a third time, such as the lunch
                    hour.
                  </td>
                  <td data-label="What to do">
                    Call, leave the last message, and close the request on your
                    list.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            The different times matter more than the number of tries. A patient
            who cannot answer at 10 AM on Tuesday usually cannot answer at 10 AM
            on Wednesday either.
          </p>
        </>
      ),
      id: "three-attempts",
      title: "The three-attempt routine",
    },
    {
      content: (
        <>
          <p>
            Every message has one job: let the patient finish without calling
            you back. Change the bracketed parts and keep the rest short.
          </p>
          <h3>First voicemail</h3>
          <blockquote>
            <p>
              “Hello, this is [name] at [practice]. I’m returning your call from
              this morning. You can request a visit any time at [web address],
              or reach me directly at [number] until [closing time] today. I’ll
              try you again this afternoon.”
            </p>
          </blockquote>
          <h3>Written message, for patients who have agreed to it</h3>
          <blockquote>
            <p>
              “This is [name] at [practice], returning your call. You can
              request a visit here: [web address]. Or call [number], we’re open
              until [time].”
            </p>
          </blockquote>
          <h3>Last message</h3>
          <blockquote>
            <p>
              “Hello, this is [name] at [practice]. I’ve tried you a few times
              and don’t want to keep ringing. Whenever you’re ready, you can
              request a visit at [web address] or call [number]. We’d be glad to
              see you.”
            </p>
          </blockquote>
          <p>
            Leave health details out of every message. You do not know who will
            hear a voicemail or read a screen. Ask your counsel what your
            practice may say in a message and what consent it needs to text.
          </p>
        </>
      ),
      id: "what-to-say",
      title: "What to say",
    },
    {
      content: (
        <>
          <p>
            Missed calls, voicemails and web forms usually land in three places.
            Put every new-patient request on one list. A shared spreadsheet is
            enough to start. It needs six columns:
          </p>
          <ul>
            <li>the time the call or request came in</li>
            <li>the number, and the name if you have it</li>
            <li>the time of each attempt, first, second and third</li>
            <li>what was left: voicemail, text, email</li>
            <li>
              the result: booked, declined, or closed after three attempts
            </li>
            <li>the initials of whoever worked it</li>
          </ul>
          <p>
            Name one owner for the list each day, and put the name on the
            schedule. The owner’s last task before closing is to read down the
            list and make sure nothing from today is still waiting on a first
            attempt.
          </p>
        </>
      ),
      id: "one-list",
      title: "One list, one owner",
    },
    {
      content: (
        <>
          <p>After two weeks the list will tell you three things.</p>
          <ol>
            <li>
              <strong>Which attempt reaches people.</strong> If most patients
              are reached on the second try, your first try is at the wrong time
              of day. Move it.
            </li>
            <li>
              <strong>How long the first attempt really takes.</strong> Compare
              it with the standard you set. If the gap is always at the same
              hour, that hour needs cover.
            </li>
            <li>
              <strong>How many requests close without contact.</strong> This is
              the number to bring down. The surest way is to need fewer
              callbacks, by letting patients request a time on your website.
            </li>
          </ol>
        </>
      ),
      id: "after-two-weeks",
      title: "What to look at after two weeks",
    },
  ],
  seoTitle: "A Callback Routine for Missed New-Patient Calls",
  slug: "missed-new-patient-calls-callback-routine",
  title: "A callback routine for missed new-patient calls",
};
