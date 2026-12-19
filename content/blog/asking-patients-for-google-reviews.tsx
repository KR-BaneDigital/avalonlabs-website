import { PostLink } from "@/components/blog/post-link";
import type { Article } from "@/lib/blog";

export const post: Article = {
  category: "Getting found",
  coverAlt:
    "A faint street map with dim points scattered over it. Strands of light cross the map and arrive at one bright point.",
  description:
    "Google forbids rewards for reviews and asking only your happiest patients. Here is how to ask every patient the same way, with the words to use.",
  intro: (
    <>
      <p>
        Ask every patient, at the same point in every visit, in the same words,
        with a link that opens your Google review page. Offer nothing in return,
        and do not sort patients into pleased and displeased first. That is the
        whole method, and it is also what Google’s rules ask for.
      </p>
      <p>
        Many practices ask now and then, when a patient says something kind at
        the desk. It feels natural, and it comes close to a habit Google
        forbids: asking only the people you expect to be pleased. This article
        gives you the rules in plain words, a routine that keeps them, and the
        wording.
      </p>
    </>
  ),
  keyPoints: [
    "Google forbids offering anything in return for a review: no payment, no discount, no free goods or services.",
    "Google also forbids asking only pleased patients, and discouraging unhappy ones from posting.",
    "Ask every patient at one fixed point in the visit, with the same words and the same link.",
    "Do not press a patient to write a review while they are in the office, and never set staff a target.",
    "Staff, relatives and vendors should not review the practice, however well meant.",
  ],
  nexus: (
    <>
      <p>
        A review describes the whole visit, and the visit starts with how hard
        it was to get one. Avalon Nexus is built so a new patient can take an
        open time on your website and hear back from your staff, instead of
        leaving a message and waiting.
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
        "No. Google prohibits offering incentives such as payment, discounts, or free goods or services in exchange for a review, for changing a review, or for removing a negative one. Google says it removes reviews that were posted because of an incentive. Ask for an honest review and offer nothing in return.",
      question:
        "Can a medical practice offer a discount or gift for a Google review?",
    },
    {
      answer:
        "No. Google’s rules say a business may not discourage or prohibit negative reviews, or selectively ask for positive ones. That rules out a survey that sends pleased patients on to Google and everyone else to a private form. Ask every patient the same way and accept the mix that comes.",
      question: "Is it allowed to ask only satisfied patients for a review?",
    },
    {
      answer:
        "No. Google does not allow reviews based on a conflict of interest, and it names current or former employment and personal or professional ties as examples. Staff, relatives and vendors should not review the practice, even when what they would write is true and well meant.",
      question: "Can our staff or their families review the practice?",
    },
    {
      answer:
        "Briefly and politely, without offers and without any detail about the person. Google says replies are public and that a business must never share a reviewer’s private information. For a practice, that includes whether the reviewer is a patient. Agree on standard wording with your counsel and invite the person to call the office.",
      question: "How should a practice reply to a negative Google review?",
    },
  ],
  sections: [
    {
      content: (
        <>
          <p>
            Google publishes its review rules in two places: the help pages for
            Business Profiles and the content policy for Google Maps. These are
            the parts that touch a practice.
          </p>
          <div className="blog-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Rule</th>
                  <th scope="col">What Google says</th>
                  <th scope="col">At your practice</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">No rewards</th>
                  <td data-label="What Google says">
                    Offering payment, discounts, or free goods or services for a
                    review, for changing one, or for removing a negative one is
                    prohibited.
                  </td>
                  <td data-label="At your practice">
                    No gift card, no money off the next visit, no entry in a
                    drawing.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Everyone or no one</th>
                  <td data-label="What Google says">
                    A business may not discourage negative reviews or
                    selectively ask for positive ones.
                  </td>
                  <td data-label="At your practice">
                    No survey that sends only pleased patients on to Google. No
                    asking only after a compliment.
                  </td>
                </tr>
                <tr>
                  <th scope="row">No pressure in the office</th>
                  <td data-label="What Google says">
                    A business should not require or pressure people to leave a
                    review while they are on the premises.
                  </td>
                  <td data-label="At your practice">
                    Hand over a card, then let the patient decide later. Nobody
                    stands by with a tablet.
                  </td>
                </tr>
                <tr>
                  <th scope="row">No targets</th>
                  <td data-label="What Google says">
                    A business may not ask staff to collect a set number of
                    reviews, or reviews with particular content.
                  </td>
                  <td data-label="At your practice">
                    No contest between front desk staff. Nobody tells a patient
                    what to write.
                  </td>
                </tr>
                <tr>
                  <th scope="row">No insiders</th>
                  <td data-label="What Google says">
                    Reviews based on a conflict of interest, such as employment
                    or a personal tie, are not allowed.
                  </td>
                  <td data-label="At your practice">
                    Staff, relatives and vendors do not review the practice.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Google says it removes reviews that were posted because of an
            incentive. A practice that breaks these rules risks the reviews it
            worked for.
          </p>
        </>
      ),
      id: "what-google-says",
      title: "What Google’s rules say",
    },
    {
      content: (
        <>
          <p>
            The rules point to one routine: a fixed moment that every patient
            passes, and the same request each time.
          </p>
          <ol>
            <li>
              <strong>Pick the moment.</strong> Checkout works, because every
              visit ends there. So does the message you already send after a
              visit.
            </li>
            <li>
              <strong>Get your review link and code</strong> from your Business
              Profile. The steps are below.
            </li>
            <li>
              <strong>Print the code on a small card</strong> with one line of
              text. Put the same link in the after-visit message.
            </li>
            <li>
              <strong>Give it to every patient.</strong> New and returning,
              cheerful and not.
            </li>
            <li>
              <strong>Say one sentence</strong> and leave it there.
            </li>
            <li>
              <strong>Read and answer</strong> the new reviews once a week. One
              named person owns this.
            </li>
          </ol>
          <p>
            Reviews are one part of{" "}
            <PostLink to="how-google-ranks-local-medical-practices">
              how Google decides which practice shows on the map
            </PostLink>
            . A steady trickle from every kind of patient is also what a careful
            reader trusts.
          </p>
        </>
      ),
      id: "one-moment",
      title: "Pick one moment and ask everyone",
    },
    {
      content: (
        <>
          <h3>At the desk</h3>
          <blockquote>
            <p>
              “Thank you for coming in today. If you’d like to tell others about
              your visit, this card opens our Google review page. An honest
              review of any kind helps the next patient decide.”
            </p>
          </blockquote>
          <h3>On the card</h3>
          <blockquote>
            <p>
              “Tell others about your visit. Scan to leave a Google review. We
              read every one.”
            </p>
          </blockquote>
          <h3>In a message, for patients who have agreed to messages</h3>
          <blockquote>
            <p>
              “Thank you for visiting [practice]. If you’d like to review your
              visit, here is the page: [link]. Honest feedback of any kind is
              welcome.”
            </p>
          </blockquote>
          <p>
            Notice what is missing: no “five stars”, no “if you were happy”, no
            reward. Asking for an honest review of any kind is what keeps the
            request inside the rules. Ask your counsel what consent your
            practice needs before it texts or emails patients.
          </p>
        </>
      ),
      id: "the-words",
      title: "The words to use",
    },
    {
      content: (
        <>
          <p>
            Your Business Profile comes with a review link and a matching QR
            code. On a computer, open your Business Profile, choose “Read
            reviews”, then “Get more reviews”. Copy the link, and save the code
            as a picture for the printer. Google says the code can only be made
            in a computer browser, not on a phone.
          </p>
          <p>
            A patient has to be signed in to a Google Account to leave a review,
            so some never will. That is fine. If nobody at the practice can sign
            in to the profile, start with{" "}
            <PostLink to="google-business-profile-for-medical-practices">
              the profile itself
            </PostLink>
            .
          </p>
        </>
      ),
      id: "link-and-code",
      title: "Where the link and the code come from",
    },
    {
      content: (
        <>
          <p>
            Asking everyone means some reviews will sting. Google’s own advice
            is that a mix of positive and negative reviews reads as more
            trustworthy, and that a reply should be polite, short and free of
            offers.
          </p>
          <p>
            A practice needs one more rule of its own: a public reply says
            nothing about a person’s care, including whether they are a patient
            at all. Agree on two or three standard replies with your counsel and
            use only those. For example:
          </p>
          <blockquote>
            <p>
              “Thank you for taking the time to write. We take all feedback
              seriously. Please call our office manager at [number] so we can
              talk directly.”
            </p>
          </blockquote>
          <p>
            If a review breaks Google’s content rules, you can report it from
            your profile. A review you simply disagree with stays, and the calm
            reply beside it is what the next patient reads.
          </p>
        </>
      ),
      id: "hard-reviews",
      title: "When a hard review arrives",
    },
  ],
  seoTitle: "Asking Patients for Google Reviews, by the Rules",
  slug: "asking-patients-for-google-reviews",
  sources: [
    {
      href: "https://support.google.com/business/answer/3474122",
      label: "Google: Tips to get more reviews",
    },
    {
      href: "https://support.google.com/contributionpolicy/answer/7400114",
      label: "Google: Prohibited and restricted content in Maps contributions",
    },
    {
      href: "https://support.google.com/business/answer/16816815",
      label: "Google: Create a link or QR code to request reviews",
    },
  ],
  title: "How to ask every patient for a Google review, within Google’s rules",
};
