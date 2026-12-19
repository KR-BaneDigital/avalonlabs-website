import { PostLink } from "@/components/blog/post-link";
import type { Article } from "@/lib/blog";

export const post: Article = {
  category: "Front desk",
  coverAlt:
    "Two strands of light pass each other three times without touching, then meet at one point.",
  description:
    "A new patient who reaches your voicemail may not wait for the callback. Measure your callback gap, then close it with six front desk changes.",
  intro: (
    <>
      <p>
        It is 8:40 on a Tuesday night. Someone’s knee has been bothering them
        for a month, and tonight they finally search for a specialist. Your
        practice comes up. They call. The office is closed, so they leave a
        message, or more likely they do not.
      </p>
      <p>
        The next morning your front desk is checking in a full waiting room. The
        callback happens at 11:15. The patient is in a meeting and misses it.
        They call back at 12:40, during lunch coverage. By Thursday, two people
        who wanted the same thing have traded four messages and booked nothing.
      </p>
      <p>
        That is phone tag. Nobody did anything wrong, and the patient is
        probably gone.
      </p>
    </>
  ),
  keyPoints: [
    "Phone tag is nobody’s fault. It is what happens when a request can only be settled by a live call.",
    "New patients are the least likely to wait, because nothing ties them to your practice yet.",
    "Count three things for two weeks: missed new-patient calls, time to first callback, and requests that never connected.",
    "The fix is to let a request be completed without both people being free at the same moment.",
  ],
  nexus: (
    <>
      <p>
        Avalon Nexus is built so a new patient can take an open time on your
        website instead of waiting for a callback. The request reaches your
        front desk with the reason for the visit and the insurance details
        attached, your staff confirm it, and the patient is told at once.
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
  sections: [
    {
      content: (
        <>
          <p>
            An existing patient knows your doctors and will wait a day for a
            callback. A new patient has no tie to you yet. They are often
            comparing two or three practices at once, and the practice that
            gives them a firm time first is in the strongest position.
          </p>
          <p>
            Phone tag also hides well. A missed call from a new patient leaves
            no trace on the schedule. Nobody sees the visit that did not happen,
            so the problem never reaches a staff meeting.
          </p>
        </>
      ),
      id: "why-new-patients",
      title: "Why phone tag costs you new patients first",
    },
    {
      content: (
        <>
          <p>Before changing anything, count three things for two weeks.</p>
          <ul>
            <li>
              <strong>Missed new-patient calls.</strong> How many calls from
              numbers you do not recognize went to voicemail or hung up? Split
              them into open hours and closed hours. Your phone system’s call
              log has this.
            </li>
            <li>
              <strong>Time to first callback.</strong> For each voicemail or web
              form from a new patient, how long was it until someone first tried
              to reach them? Use the time on the message and the time in the
              call log.
            </li>
            <li>
              <strong>Never connected.</strong> How many of those requests ended
              without a conversation at all?
            </li>
          </ul>
          <p>
            A tally sheet at the front desk is enough. The point is not
            precision. The point is to see whether your gap is after hours,
            during the morning rush, or in the follow-up.
          </p>
        </>
      ),
      id: "measure-the-gap",
      title: "Measure your callback gap",
    },
    {
      content: (
        <>
          <h3>
            1. Let patients choose a time instead of asking for a callback
          </h3>
          <p>
            The surest way to end phone tag is to stop needing the call. Show
            real open times on your website and let the patient ask for one. The
            request can arrive at 8:40 at night and be confirmed at 8:05 the
            next morning, without the two of you ever being free at the same
            moment. If handing over the calendar worries your doctors, start
            with requests that your staff confirm. The{" "}
            <PostLink to="online-booking-medical-practice-decisions">
              nine decisions behind online booking
            </PostLink>{" "}
            explain how.
          </p>
          <h3>2. Ask for everything in the first request</h3>
          <p>
            A callback often exists only to collect what the form did not ask:
            the reason for the visit, the insurance plan, the times that work.
            Ask for those up front and one reply can settle the visit.
          </p>
          <h3>3. Reply in writing first</h3>
          <p>
            If the patient has agreed to texts or email, send the confirmation
            or the question in writing and call only when you need to. A message
            waits for the patient. A call does not. Ask your counsel what
            consent your practice needs before it texts anyone.
          </p>
          <h3>4. Set a reply standard and name an owner</h3>
          <p>
            Decide how fast a new-patient request gets its first reply, write
            the number down, and make one person responsible for the list each
            day. A request that belongs to everyone at the desk belongs to no
            one during the morning rush.
          </p>
          <h3>5. Give after-hours callers somewhere to go</h3>
          <p>
            Change the closed-hours greeting so it does more than take a
            message. Tell callers they can request a visit on your website right
            now, and say the address slowly.
          </p>
          <h3>6. Keep one list</h3>
          <p>
            Voicemails, web forms and online requests usually land in three
            places and get worked in whatever order someone remembers. Put every
            new-patient request on one list, oldest first, with a note of what
            has been done so far.
          </p>
        </>
      ),
      id: "six-ways",
      title: "Six ways to close the gap",
    },
    {
      content: (
        <>
          <ul>
            <li>
              <strong>A contact form that promises a callback.</strong> It moves
              phone tag from the phone to the website. The patient still waits
              for a call they may miss.
            </li>
            <li>
              <strong>An answering service that only takes messages.</strong>{" "}
              The message is neater. The callback problem is unchanged.
            </li>
            <li>
              <strong>More staff on the phones.</strong> It helps at 10 in the
              morning. It does nothing at 8:40 at night, when a person with a
              day job finally has time to look for care.
            </li>
          </ul>
        </>
      ),
      id: "what-does-not-work",
      title: "Three fixes that do not work on their own",
    },
    {
      content: (
        <>
          <p>
            Pick one doctor and one visit type, usually a new-patient
            consultation. Offer request times for it on your website for a week
            and keep the tally sheet going. Then compare how many of those
            requests became visits with how many voicemails did.
          </p>
          <p>
            You will know from your own numbers whether to widen it, and you
            will have something concrete to show the doctors who were unsure.
          </p>
        </>
      ),
      id: "one-week-trial",
      title: "Try it for one week",
    },
  ],
  seoTitle: "How to Stop Losing New Patients to Phone Tag",
  slug: "stop-losing-new-patients-to-phone-tag",
  title: "How to stop losing new patients to phone tag",
};
