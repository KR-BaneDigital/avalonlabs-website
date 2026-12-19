import { PostLink } from "@/components/blog/post-link";
import type { Article } from "@/lib/blog";

export const post: Article = {
  category: "First visit",
  coverAlt:
    "A page drawn in faint lines. A strand of light runs down it and each row it passes lights up.",
  description:
    "A new patient decides on one page whether to book. Here are the nine questions that page must answer, in order, with a five-minute test you can run today.",
  intro: (
    <>
      <p>
        A new-patient page has to answer nine questions, in the order a patient
        asks them: are you taking new patients, do you treat my problem, do you
        take my insurance, where and when, who will I see, how do I book, what
        do I bring, what might it cost, and what happens after I ask.
      </p>
      <p>
        Your front desk answers those same nine questions by phone all day. Put
        the answers on one page, in plain words. A patient who would have called
        at a busy moment can book without calling, and the calls you still get
        start further along.
      </p>
    </>
  ),
  keyPoints: [
    "One page, called “New patients”, linked from the main menu and from your Google profile.",
    "Nine questions in the order patients ask them. The first is whether you are taking new patients at all.",
    "Every answer is words on the page. No answer is “call us for details”.",
    "Test it with someone outside the practice, on a phone, with a timer.",
  ],
  nexus: (
    <>
      <p>
        Avalon Nexus is built so the answer to “how do I book” is an open time
        the patient can take on that page. The request reaches your front desk
        with the reason for the visit and the insurance details attached, and
        your staff confirm it.
      </p>
      <p>
        Nexus is coming soon. See{" "}
        <a href="/nexus">what booking looks like for the patient</a>, or{" "}
        <a href="/waitlist">join the waitlist</a>.
      </p>
    </>
  ),
  questions: [
    {
      answer:
        "Nine things, in this order: whether you are taking new patients, what you treat, which insurance you accept, your locations and hours, who the patient will see, how to book, what to bring, what the visit may cost, and what happens after the patient asks for a visit.",
      question: "What should a new-patient page include?",
    },
    {
      answer:
        "Yes, as a list in text, with the date it was last checked and a line saying coverage is confirmed before the visit. Give the list one owner. A list that is out of date is worse than none, because a patient relies on it.",
      question:
        "Should a practice list the insurance plans it accepts on its website?",
    },
    {
      answer:
        "In the main menu under the words “New patients”, on the first screen of the homepage, on every doctor’s page, and as the appointment link on your Google Business Profile. A patient should reach it in one step from wherever they land.",
      question: "Where should the new-patient page be linked from?",
    },
    {
      answer:
        "A form to print is hard to use on a phone, which is where many patients will open it. If you can, let patients fill forms in online before the visit. If a printable form is all you have, say so plainly and tell patients how early to arrive to fill it in.",
      question: "Should new-patient forms be offered as PDFs?",
    },
  ],
  sections: [
    {
      content: (
        <>
          <p>
            A person looking for a new doctor arrives with a short list of
            worries, and they are the same worries for nearly everyone. On most
            practice websites the answers exist, but they are spread across an
            insurance page, a locations page, a forms page and the footer. Some
            are only available by phone.
          </p>
          <p>
            Each missing answer is a reason to call. A call at the wrong moment
            reaches voicemail, and a new patient who reaches voicemail may not
            wait. That part of the story is in{" "}
            <PostLink to="stop-losing-new-patients-to-phone-tag">
              how to stop losing new patients to phone tag
            </PostLink>
            .
          </p>
        </>
      ),
      id: "why-one-page",
      title: "Why it has to be one page",
    },
    {
      content: (
        <>
          <ol>
            <li>
              <strong>Are you taking new patients?</strong> Say yes in the first
              line. If some doctors are not, say which are.
            </li>
            <li>
              <strong>Do you treat my problem?</strong> List the conditions and
              visit reasons you see new patients for, in the words patients use.
              Say what you do not treat and where to go instead.
            </li>
            <li>
              <strong>Do you take my insurance?</strong> A list of plans in
              text, the date it was last checked, and what happens if a plan is
              not on it.
            </li>
            <li>
              <strong>Where and when?</strong> Each office, its address, its
              hours, and where to park.
            </li>
            <li>
              <strong>Who will I see?</strong> The doctors who take new
              patients, each with a link to their own page.
            </li>
            <li>
              <strong>How do I book?</strong> The fastest way first. If patients
              can request a time online, put that above the phone number.
            </li>
            <li>
              <strong>What do I bring?</strong> Insurance card, photo ID,
              medication list, referral if one is needed, and any forms.
            </li>
            <li>
              <strong>What might it cost?</strong> Say what you can say
              honestly: that you check coverage before the visit and will tell
              the patient what their plan shows. If you have a self-pay price
              for a first visit, state it.
            </li>
            <li>
              <strong>What happens after I ask?</strong> Who will confirm, how,
              and by when. “We confirm every request by the next working
              morning” is the kind of sentence that keeps a patient from booking
              somewhere else in the meantime.
            </li>
          </ol>
        </>
      ),
      id: "nine-questions",
      title: "The nine questions, in the order patients ask them",
    },
    {
      content: (
        <>
          <ul>
            <li>
              <strong>“Call us for details.”</strong> It is the answer to
              nothing, and it sends the patient back to the phone.
            </li>
            <li>
              <strong>A mission statement above the answers.</strong> Put it on
              the About page. This page has a job.
            </li>
            <li>
              <strong>A slideshow.</strong> It pushes the first answer below the
              screen on a phone.
            </li>
            <li>
              <strong>Insurance logos as a picture.</strong> A patient cannot
              search a picture for their plan’s name.
            </li>
          </ul>
        </>
      ),
      id: "what-to-leave-off",
      title: "What to leave off",
    },
    {
      content: (
        <>
          <p>
            Hand the page to someone who has never been to your practice. Use
            their phone, not your office computer. Start a timer and ask them to
            find four things:
          </p>
          <ol>
            <li>whether you take a plan you name</li>
            <li>the soonest way to be seen</li>
            <li>what to bring to the first visit</li>
            <li>what will happen after they ask for a visit</li>
          </ol>
          <p>
            Anything that takes more than ten seconds needs to move up the page
            or be said more plainly. Anything they cannot find at all is a call
            your front desk is taking today.
          </p>
          <p>
            Then give the page an owner and a date. Put “Last checked” with the
            month at the bottom, and have the owner read the page on the first
            working day of each month.
          </p>
        </>
      ),
      id: "five-minute-test",
      title: "A five-minute test",
    },
  ],
  seoTitle: "New-Patient Page: Nine Questions to Answer",
  slug: "new-patient-page-questions-to-answer",
  title: "The new-patient page: nine questions it has to answer",
};
