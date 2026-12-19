import { PostLink } from "@/components/blog/post-link";
import type { Article } from "@/lib/blog";

export const post: Article = {
  category: "Online booking",
  coverAlt:
    "A grid of small dim squares like a calendar. One square is lit, and a strand of light arrives at it.",
  description:
    "Do not put every appointment online on day one. Start with two or three visit types that pass four simple tests, then add more once those run cleanly.",
  intro: (
    <>
      <p>
        Start online booking with two or three visit types: the ones that are
        the same length every time, that a patient can pick correctly without
        help, that need nothing checked in advance, and that are cheap to fix
        when someone picks wrong. For most practices that means the new-patient
        visit and the routine follow-up.
      </p>
      <p>
        Everything else stays on the phone for now. That is a starting line, not
        a verdict. A short list that works teaches your staff and your patients
        to trust the page, and each type you add later is easier than the one
        before.
      </p>
    </>
  ),
  keyPoints: [
    "Begin with two or three visit types. Each one you add is another choice a patient can get wrong.",
    "A visit type is ready for online booking when it has a fixed length, a plain name, nothing to check first, and a cheap fix when it is picked wrong.",
    "Offer the new-patient visit first. A new patient has no tie to the practice yet and may be looking after hours.",
    "Say on the booking page which visits still need a phone call, and give the number.",
    "Review after thirty days, and add a type only when staff rarely have to change what patients picked.",
  ],
  nexus: (
    <>
      <p>
        Avalon Nexus is built for a careful start like this one: a patient picks
        an open time on your website, and your staff confirm the request before
        it is final. A wrong pick costs a short message, not an empty slot.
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
        "Usually yes, and first. A new patient often looks for a practice outside office hours and has no tie to you yet, so a callback is easy to lose. Offer one clearly named new-patient visit of a fixed length, and have your staff confirm each request after checking whatever must be checked, such as insurance or a referral.",
      question: "Should new-patient visits be bookable online?",
    },
    {
      answer:
        "Two or three. Each type you add is another choice a patient can get wrong and another rule your staff must remember. Begin with the types that are the same length every time and need no check in advance. Add another only after a month in which staff rarely had to change what patients picked.",
      question: "How many visit types should we offer online at the start?",
    },
    {
      answer:
        "Anything whose length depends on the case, anything that needs an authorization, a referral or records before it can happen, procedures that tie up a room or equipment, and urgent problems. Say so on the booking page, with the number to call, so a patient with one of those needs is not left guessing.",
      question: "Which visits should stay on the phone?",
    },
    {
      answer:
        "Expect some, and treat each as a note about your wording. If patients keep choosing a follow-up when they are new, the names or the one-line descriptions are unclear. Having staff confirm every request means a wrong pick costs a short message to the patient instead of an empty or overrun slot.",
      question: "What if patients pick the wrong visit type?",
    },
  ],
  sections: [
    {
      content: (
        <>
          <p>
            Write down every kind of appointment your schedule holds. Then put
            each one through these four questions. A type that passes all four
            can go online now.
          </p>
          <div className="blog-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Question</th>
                  <th scope="col">Ready for online</th>
                  <th scope="col">Keep on the phone</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Is it always the same length?</th>
                  <td data-label="Ready for online">
                    Yes. Every one is booked for the same number of minutes.
                  </td>
                  <td data-label="Keep on the phone">
                    The length depends on the case, and someone has to judge it.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Can a patient pick it without help?</th>
                  <td data-label="Ready for online">
                    The name is in patients’ words and means one thing.
                  </td>
                  <td data-label="Keep on the phone">
                    Staff usually ask two or three questions before they know
                    which type it is.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Must anything be checked first?</th>
                  <td data-label="Ready for online">
                    Nothing, or only what staff can check after the request
                    arrives.
                  </td>
                  <td data-label="Keep on the phone">
                    It cannot happen without an authorization, records or
                    results in hand.
                  </td>
                </tr>
                <tr>
                  <th scope="row">What does a wrong pick cost?</th>
                  <td data-label="Ready for online">
                    A short message and a new label on the same slot.
                  </td>
                  <td data-label="Keep on the phone">
                    A room, a machine or a long block of a doctor’s time left
                    empty.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      ),
      id: "four-questions",
      title: "Four questions for each visit type",
    },
    {
      content: (
        <>
          <p>
            Here is how the sorting often comes out. It is an illustration. Your
            own list will differ, and the four questions decide, not this list.
          </p>
          <ul>
            <li>
              <strong>Start with:</strong> the new-patient visit, and the
              routine follow-up visit.
            </li>
            <li>
              <strong>Add next:</strong> a yearly or routine check, and a video
              follow-up if you offer one.
            </li>
            <li>
              <strong>Add later, with care:</strong> a second opinion that needs
              records sent ahead, or a visit that needs a referral on file.
            </li>
            <li>
              <strong>Keep on the phone:</strong> procedures, anything that
              needs an authorization, and urgent problems.
            </li>
          </ul>
          <p>
            Put the new-patient visit first even if it is the harder of the two.
            An existing patient will call you back. A new one is choosing
            between you and the next name on the list, often in the evening.
          </p>
        </>
      ),
      id: "how-it-sorts",
      title: "How the sorting usually comes out",
    },
    {
      content: (
        <>
          <p>
            Patients do not know your schedule’s codes. Each type on the booking
            page needs three things.
          </p>
          <ol>
            <li>
              <strong>A name in patients’ words.</strong> “New patient visit”,
              not “NP consult 40”.
            </li>
            <li>
              <strong>One sentence saying who it is for.</strong> “For anyone we
              have not seen before, or not in the last three years.”
            </li>
            <li>
              <strong>How long to allow.</strong> Include the time to arrive
              early if you ask for it.
            </li>
          </ol>
          <p>Under the list, say plainly what is not there:</p>
          <blockquote>
            <p>
              “For a procedure, or for a problem that cannot wait, please call
              us at [number]. If this is a medical emergency, call 911.”
            </p>
          </blockquote>
          <p>
            That one line keeps the wrong visits off the page and tells the
            patient you have not forgotten them.
          </p>
        </>
      ),
      id: "name-them",
      title: "Name them the way patients talk",
    },
    {
      content: (
        <>
          <p>
            For the first month, treat every online booking as a request that
            your staff confirm. The patient picks a time. Someone at the desk
            checks the type, the insurance and anything else, then confirms or
            offers another time. Nothing is final until a person has looked.
          </p>
          <p>
            This is slower than booking outright, and it is the reason you can
            start at all. It turns each wrong pick into a quick fix. The other
            choices that come with opening the schedule are in{" "}
            <PostLink to="online-booking-medical-practice-decisions">
              nine decisions to make first
            </PostLink>
            .
          </p>
        </>
      ),
      id: "request-first",
      title: "Start with a request your staff confirm",
    },
    {
      content: (
        <>
          <p>
            After thirty days, count three things for each visit type you
            offered.
          </p>
          <ol>
            <li>How many requests came in.</li>
            <li>
              How many your staff had to change: a different type, a different
              length, or a move back to the phone.
            </li>
            <li>How many of those patients came in.</li>
          </ol>
          <p>
            If staff changed most of the requests for a type, the name or the
            sentence under it is wrong. Fix the wording and count again. If they
            changed few, add the next type on your list, and tell the front desk
            the day before it appears.
          </p>
        </>
      ),
      id: "thirty-days",
      title: "Look again after thirty days",
    },
  ],
  seoTitle: "Which Visit Types to Offer Online First",
  slug: "which-visit-types-to-offer-online-first",
  title: "Which visit types to offer online first",
};
