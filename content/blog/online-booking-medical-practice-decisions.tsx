import { PostLink } from "@/components/blog/post-link";
import type { Article } from "@/lib/blog";

export const post: Article = {
  category: "Online booking",
  coverAlt:
    "A grid of small dim squares like a calendar. One square is lit, and a strand of light arrives at it.",
  description:
    "Adding online booking to a medical practice website? Decide these nine things first, from request or instant booking to insurance and who confirms.",
  intro: (
    <>
      <p>
        When a practice talks about online booking, the doctors usually raise
        the same worry: strangers will fill my schedule with the wrong visits at
        the wrong times. It is a fair worry, and it has kept many practices on
        phone-only scheduling.
      </p>
      <p>
        But online booking is not one switch. It is a set of rules, and you
        write them. Make these nine decisions before you turn anything on and
        the calendar stays yours.
      </p>
    </>
  ),
  keyPoints: [
    "Online booking does not mean handing strangers your calendar. You set the rules.",
    "Start with requests your staff confirm, for one or two visit types, and widen from there.",
    "Your EHR or practice management system stays the schedule of record. The booking tool reads from it.",
    "Run a test booking on a phone, end to end, before any patient sees it.",
  ],
  nexus: (
    <>
      <p>
        Avalon Nexus is built around these rules. Only the doctors, offices and
        visit types you approve can be booked. A request never takes the slot
        until your staff confirm it. Your EHR stays the schedule of record, and
        DrChrono is the first EHR integration, now in development.
      </p>
      <p>
        Nexus is coming soon. See <a href="/nexus">how booking works</a> and{" "}
        <a href="/integrations">what Nexus is built to connect with</a>, or{" "}
        <a href="/waitlist">join the waitlist</a>.
      </p>
    </>
  ),
  sections: [
    {
      content: (
        <>
          <h3>1. Request or instant booking?</h3>
          <p>
            With instant booking, the patient picks a time and it is theirs.
            With a request, the patient picks a time and your staff confirm it.
            Requests are slower by a few hours and far easier for a practice to
            trust, because nothing lands on the schedule that a person on your
            team did not approve. Many practices start with requests and move
            their simplest visit types to instant booking later.
          </p>
          <h3>2. Which visit types?</h3>
          <p>
            Do not open everything. Start with the visits that are easy to
            describe and hard to book wrong, usually a new-patient consultation
            and one or two common follow-ups. Keep procedures, and anything that
            needs a referral or prior authorization, on the phone for now.
          </p>
          <h3>3. Which doctors and offices?</h3>
          <p>
            Offer only the providers who have agreed to it and the locations
            where the front desk is ready. A patient should never be able to
            pick a doctor who is not taking new patients.
          </p>
          <h3>4. New patients, existing patients, or both?</h3>
          <p>
            The two groups need different questions. A new patient has to tell
            you who they are and why they are coming. An existing patient should
            not be asked to. If you can only do one well at first, do new
            patients. They are the ones you{" "}
            <PostLink to="stop-losing-new-patients-to-phone-tag">
              lose to a slow callback
            </PostLink>
            .
          </p>
        </>
      ),
      id: "what-patients-can-book",
      title: "What patients can book",
    },
    {
      content: (
        <>
          <h3>5. How much of the calendar do you show?</h3>
          <p>
            You do not have to show every open slot. Decide the earliest a visit
            can be booked, how far ahead patients can look, and which blocks
            stay private. A handful of good times serves the patient better than
            an empty-looking week or the entire year.
          </p>
          <h3>6. What do you ask, and when?</h3>
          <p>
            Every question you add before the patient sees a time is a chance
            for them to give up. Ask only what you need to route the visit, show
            the times, and collect the rest after they have chosen one.
          </p>
          <h3>7. What happens with insurance?</h3>
          <p>
            Decide what you collect, who checks it and when, and what the
            patient is told if the plan is not one you take. The worst place to
            discover a coverage problem is at the front desk on the day of the
            visit.
          </p>
        </>
      ),
      id: "what-you-show-and-ask",
      title: "What patients see and what you ask",
    },
    {
      content: (
        <>
          <h3>8. Who confirms, and how fast?</h3>
          <p>
            A request that sits is a callback by another name. Name the person
            who owns new requests each day and set a standard for the first
            reply. Then tell the patient what to expect on the screen they see
            after asking. “We confirm requests within one business day” beats
            silence.
          </p>
          <h3>9. Where does the schedule of record live?</h3>
          <p>
            It should stay where it is now, in your EHR or practice management
            system. The booking tool should read open times from it and never
            become a second calendar that someone has to keep in step by hand.
            Ask any vendor exactly how this works with your system, and whether
            the time is checked again at the moment your staff confirm.
          </p>
        </>
      ),
      id: "behind-the-desk",
      title: "What happens behind the desk",
    },
    {
      content: (
        <>
          <h3>Test it like a patient</h3>
          <p>
            Make a test booking from a phone, not a desktop, starting on your
            own website. Follow it all the way through: the request, what your
            staff see, the confirmation, the reminder. Then open it to one
            doctor for two weeks before you open it to everyone.
          </p>
          <h3>Treat the form as patient information</h3>
          <p>
            A booking form collects a person’s name and the reason they want
            care. Ask the vendor for a business associate agreement, and keep
            advertising and analytics scripts off the pages where patients type.
            Your compliance lead or counsel should sign off before launch.
          </p>
        </>
      ),
      id: "before-you-launch",
      title: "Before you launch",
    },
  ],
  seoTitle: "Online Booking for Your Practice: 9 Decisions",
  slug: "online-booking-medical-practice-decisions",
  title: "Online booking for your practice: nine decisions to make first",
};
