import { PostLink } from "@/components/blog/post-link";
import type { Article } from "@/lib/blog";

export const post: Article = {
  category: "First visit",
  coverAlt:
    "Strands of light pass through a row of upright marks and come out as one bright line that ends at a point.",
  description:
    "Check a new patient’s coverage before they arrive, not at the desk. A front desk checklist: what to collect, what to verify, and what to tell the patient.",
  intro: (
    <>
      <p>
        Check a new patient’s insurance in three steps: collect the plan details
        with the request, verify coverage two working days before the visit, and
        tell the patient what you found before they arrive. The desk on the
        morning of the visit is the worst place for anyone to learn that a plan
        is inactive or a referral is missing.
      </p>
      <p>
        This is the checklist for those three steps. It covers what to ask for,
        what to look up, the words to use with the patient, and what to do when
        the news is bad.
      </p>
    </>
  ),
  keyPoints: [
    "Collect the plan details with the request, so the check can happen before the visit.",
    "Verify seven things two working days ahead, including whether this doctor at this office is in the plan’s network.",
    "Tell the patient what the plan shows, and say it is not a promise of what the plan will pay.",
    "Bad news two days early gives the patient choices. Bad news at the desk gives them none.",
  ],
  nexus: (
    <>
      <p>
        Avalon Nexus is built so a new patient’s request arrives with their
        insurance details already attached, which gives your team the days
        before the visit to check coverage. Automatic eligibility checks are
        planned. Either way, your staff decide what happens next.
      </p>
      <p>
        Nexus is coming soon. See{" "}
        <a href="/integrations">what is planned for insurance checks</a>, or{" "}
        <a href="/waitlist">join the waitlist</a>.
      </p>
    </>
  ),
  questions: [
    {
      answer:
        "Collect the plan details when the patient asks for the visit, verify coverage two working days before it, and look again that morning at anything still open. Two days is enough time to fix a missing referral or to reschedule, and close enough to the visit that what you see is current.",
      question: "When should a practice verify a new patient’s insurance?",
    },
    {
      answer:
        "The patient’s full name as printed on the card, date of birth, the plan name, the member ID, the group number, and the subscriber’s name and date of birth if the patient is not the subscriber. Ask whether there is a second plan as well.",
      question: "What information do we need to check a patient’s coverage?",
    },
    {
      answer:
        "Tell them what their plan shows today, for example the copay listed for this kind of visit and whether a deductible applies, and say plainly that this is not a promise of what the plan will pay. Put it in writing if the patient has agreed to messages.",
      question:
        "What should we tell a new patient about cost before the first visit?",
    },
    {
      answer:
        "One named person each day, written on the schedule. When the check belongs to whoever has a free moment, it is skipped on the busiest days, when it matters most.",
      question: "Who at the front desk should verify insurance?",
    },
  ],
  sections: [
    {
      content: (
        <>
          <div className="blog-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">When</th>
                  <th scope="col">What happens</th>
                  <th scope="col">Why then</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">With the request</th>
                  <td data-label="What happens">
                    Collect the plan details listed below.
                  </td>
                  <td data-label="Why then">
                    The patient has the card in hand, and you avoid a second
                    call.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Two working days before</th>
                  <td data-label="What happens">
                    Verify coverage and tell the patient the result.
                  </td>
                  <td data-label="Why then">
                    There is still time to get a referral or to move the visit.
                  </td>
                </tr>
                <tr>
                  <th scope="row">The morning of the visit</th>
                  <td data-label="What happens">
                    Look again at anything that was still open.
                  </td>
                  <td data-label="Why then">
                    Nothing unresolved should be discovered at the desk.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      ),
      id: "when-to-check",
      title: "When to check",
    },
    {
      content: (
        <>
          <p>
            Ask for these when the patient requests the visit, whether by phone
            or on your website.
          </p>
          <ul>
            <li>full name, exactly as printed on the card</li>
            <li>date of birth</li>
            <li>plan name and insurer</li>
            <li>member ID and group number</li>
            <li>
              the subscriber’s name and date of birth, if the patient is covered
              under someone else
            </li>
            <li>whether there is a second plan</li>
          </ul>
          <p>
            A photo of both sides of the card saves typing mistakes. Ask your
            counsel how your practice may receive and keep one safely before you
            ask patients to send it.
          </p>
        </>
      ),
      id: "what-to-collect",
      title: "What to collect with the request",
    },
    {
      content: (
        <>
          <p>
            Use the insurer’s provider portal, your clearinghouse or the phone
            line on the back of the card. Whichever you use, come away with
            seven answers and write them on the appointment.
          </p>
          <ol>
            <li>Is the coverage active on the date of the visit?</li>
            <li>
              Is this doctor, at this office, in the plan’s network? Check the
              doctor and the location, not only the practice name.
            </li>
            <li>
              Does the plan require a referral from a primary care doctor?
            </li>
            <li>Does this kind of visit need prior authorization?</li>
            <li>What copay or coinsurance does the plan show for it?</li>
            <li>Does a deductible apply, and how much of it remains?</li>
            <li>Is there a second plan, and which one pays first?</li>
          </ol>
          <p>
            Note the date, the source and your initials beside the answers. If a
            question comes up later, you will want to know who looked and where.
          </p>
        </>
      ),
      id: "what-to-verify",
      title: "Seven things to verify",
    },
    {
      content: (
        <>
          <p>
            Tell the patient what you found, in plain words, before the visit.
            Two rules: say what the plan shows, and never promise what it will
            pay.
          </p>
          <blockquote>
            <p>
              “We checked your plan ahead of your visit on Thursday. It shows
              your coverage is active and lists a copay of [amount] for this
              kind of visit. That is what your plan shows today. It is not a
              promise of what the plan will pay. Please bring your card and a
              photo ID.”
            </p>
          </blockquote>
          <p>
            If the patient has agreed to texts or email, send it in writing so
            they can read it again. Ask your counsel what your practice may put
            in a message.
          </p>
        </>
      ),
      id: "what-to-tell-the-patient",
      title: "What to tell the patient",
    },
    {
      content: (
        <>
          <p>
            Sometimes the plan is inactive, the doctor is out of network, or a
            referral is missing. Call the patient the same day you find out.
            Give them the choices, and let them choose.
          </p>
          <ul>
            <li>
              <strong>Inactive coverage.</strong> The patient may have a new
              card. Ask. If not, offer to hold the time while they call their
              insurer, or to move the visit.
            </li>
            <li>
              <strong>Out of network.</strong> Say so plainly. If you have a
              self-pay price for a first visit, give it. Offer to keep or
              release the time.
            </li>
            <li>
              <strong>Referral or authorization missing.</strong> Tell the
              patient exactly what is needed and from whom, and whether your
              office or theirs has to ask for it.
            </li>
          </ul>
          <p>
            A patient who hears this two days ahead can still act on it. Put the
            line about checking coverage on your{" "}
            <PostLink to="new-patient-page-questions-to-answer">
              new-patient page
            </PostLink>{" "}
            too, so patients expect the call.
          </p>
        </>
      ),
      id: "bad-news",
      title: "When the news is bad",
    },
  ],
  seoTitle: "Insurance Check Before the First Visit",
  slug: "insurance-check-before-first-visit",
  title: "Checking insurance before the first visit: a front desk checklist",
};
