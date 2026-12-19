import { PostLink } from "@/components/blog/post-link";
import type { Article } from "@/lib/blog";

export const post: Article = {
  category: "Getting found",
  coverAlt:
    "A page drawn in faint lines. A strand of light runs down it and each row it passes lights up.",
  description:
    "A page for each condition helps patients find you only when the practice has something of its own to say. Use this four-question test before you write one.",
  intro: (
    <>
      <p>
        Write a page for a condition when your practice has something of its own
        to say about it: who treats it here, what the first visit involves, what
        you try first and when you refer out. Do not write one page per
        condition per town, and do not publish pages that only repeat what an
        encyclopedia already says.
      </p>
      <p>
        That is close to what Google asks for in its own words. Its guidance for
        ordinary search and for its AI answers says the same thing twice: more
        pages do not make a site better, and pages made mainly to catch searches
        break its rules.
      </p>
    </>
  ),
  keyPoints: [
    "Google says a high quantity of pages does not make a website better or more relevant.",
    "Pages aimed at particular cities that all lead to the same place are one of Google’s own examples of doorway abuse.",
    "A condition page earns its place when it says what only your practice can: who treats it, how the first visit goes, what you try first.",
    "Have a doctor read and correct every condition page, and put the doctor’s name and the date on it.",
    "Start with the five conditions you see most, counted from your schedule, and write one a month.",
  ],
  nexus: (
    <>
      <p>
        A condition page does its work when the patient reading it can act.
        Avalon Nexus is built so that page can end with open times on your own
        website instead of a phone number and a wait.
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
        "Not for the number alone. Google says a high quantity of pages does not make a site better or more relevant, and that creating separate pages for every variation of a search, mainly to influence rankings, breaks its spam policies. A handful of pages a doctor has written or reviewed is fine. Hundreds of near copies are the risk.",
      question:
        "Does Google penalize a practice for having many condition pages?",
    },
    {
      answer:
        "No, unless you have an office there with its own address, hours and staff. Google lists pages aimed at particular cities that all lead to the same place as an example of doorway abuse. One page for each real office, plus a clear statement of the area you serve, does the honest version of the same job.",
      question: "Should we make a separate page for each town we serve?",
    },
    {
      answer:
        "You can use it to help with a draft. Google’s policy is aimed at many pages generated without adding value for readers, whatever tool made them. For a health topic, the test is whether a doctor at your practice has read the page, corrected it, added how your practice handles the condition, and put a name and a date on it.",
      question: "Can we use AI to write condition pages?",
    },
    {
      answer:
        "The parts only your practice can write: which doctor treats the condition, what the first visit for it involves, which treatments you offer and in what order you usually consider them, and when you would send a patient elsewhere. General definitions are everywhere already. Google calls that commodity content and asks for more.",
      question: "What makes a condition page worth reading?",
    },
  ],
  sections: [
    {
      content: (
        <>
          <p>Three of Google’s own pages bear on this question.</p>
          <ul>
            <li>
              <strong>Its guide to AI answers in Search</strong> says it may be
              tempting to create separate content for every way people might
              search, and that doing so mainly to influence rankings or AI
              answers violates its spam policies. It adds that a high quantity
              of pages does not make a site higher quality.
            </li>
            <li>
              <strong>Its spam policies</strong> name two abuses. Scaled content
              abuse is many pages generated mainly to manipulate rankings, with
              AI tools or without. Doorway abuse is pages created to rank for
              similar searches, such as pages aimed at particular cities that
              funnel visitors to one page.
            </li>
            <li>
              <strong>Its guidance on helpful content</strong> asks whether a
              page was written or reviewed by someone who knows the topic well,
              and says Google’s systems give more weight to signs of expertise
              and trust on topics that affect health.
            </li>
          </ul>
          <p>
            None of this says a practice should avoid condition pages. It says
            each one has to be worth a patient’s time for a reason other than
            the search that led there.
          </p>
        </>
      ),
      id: "what-google-says",
      title: "What Google says about pages like these",
    },
    {
      content: (
        <>
          <p>
            Before anyone writes a condition page, put the condition through
            four questions. A no to any of them means it belongs as a paragraph
            on a broader page.
          </p>
          <ol>
            <li>
              <strong>Do we see it often?</strong> Count from your schedule, not
              from a list of search terms.
            </li>
            <li>
              <strong>Can a named doctor here say how we handle it?</strong> How
              you evaluate it, what you try first, when you refer out.
            </li>
            <li>
              <strong>
                Would we hand this page to a patient in the office?
              </strong>{" "}
              If it is only useful to a search engine, it is not useful.
            </li>
            <li>
              <strong>Is it more than another page of ours reworded?</strong>{" "}
              Two pages that differ by a few words are one page.
            </li>
          </ol>
        </>
      ),
      id: "four-question-test",
      title: "A four-question test",
    },
    {
      content: (
        <>
          <p>A condition page that passes the test holds these parts.</p>
          <div className="blog-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Part</th>
                  <th scope="col">What to write</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">The name</th>
                  <td data-label="What to write">
                    What patients call it, with the clinical term beside it.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Who treats it here</th>
                  <td data-label="What to write">
                    Each doctor by name, linked to that doctor’s own page.
                  </td>
                </tr>
                <tr>
                  <th scope="row">The first visit</th>
                  <td data-label="What to write">
                    What happens, how long it takes, what to bring.
                  </td>
                </tr>
                <tr>
                  <th scope="row">What we offer</th>
                  <td data-label="What to write">
                    The treatments you provide, in the order you usually
                    consider them. No promises about results.
                  </td>
                </tr>
                <tr>
                  <th scope="row">When to go elsewhere</th>
                  <td data-label="What to write">
                    The signs that need urgent care, and what you refer out.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Getting in</th>
                  <td data-label="What to write">
                    Whether a referral is needed, and how to request a visit.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Who checked it</th>
                  <td data-label="What to write">
                    “Reviewed by Dr. [name], [month and year].”
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            The first, second and sixth rows are also the facts an assistant
            looks for when a patient asks who treats a problem nearby. See{" "}
            <PostLink to="what-ai-assistants-read-about-your-practice">
              what AI assistants read about your practice
            </PostLink>
            .
          </p>
        </>
      ),
      id: "what-goes-on-it",
      title: "What goes on a page that passes",
    },
    {
      content: (
        <>
          <ul>
            <li>
              <strong>A page per town.</strong> “Knee pain in [town]”, repeated
              for every town around you, is Google’s doorway example almost word
              for word.
            </li>
            <li>
              <strong>Pages published unread.</strong> If no doctor has read it,
              it should not carry the practice’s name.
            </li>
            <li>
              <strong>Borrowed definitions.</strong> A reworded encyclopedia
              entry adds nothing a patient cannot find elsewhere.
            </li>
            <li>
              <strong>Promises about results.</strong> Describe what you do, not
              what will happen.
            </li>
            <li>
              <strong>Patient stories without written permission.</strong> Ask
              your counsel before using any.
            </li>
          </ul>
        </>
      ),
      id: "what-to-avoid",
      title: "What to leave off the website",
    },
    {
      content: (
        <>
          <p>
            Pull the five conditions you saw most last quarter from your
            schedule. Run each through the test. Write the first page this
            month, have the doctor correct it, and publish it with their name
            and the date.
          </p>
          <p>
            One page a month is enough. In a year the practice has a dozen pages
            that each say something true about how it works, and each one links
            to the{" "}
            <PostLink to="new-patient-page-questions-to-answer">
              new-patient page
            </PostLink>{" "}
            where a reader can act.
          </p>
        </>
      ),
      id: "where-to-start",
      title: "Where to start",
    },
  ],
  seoTitle: "Should a Practice Write a Page per Condition?",
  slug: "condition-pages-for-medical-practices",
  sources: [
    {
      href: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
      label:
        "Google: Optimizing your website for generative AI features on Google Search",
    },
    {
      href: "https://developers.google.com/search/docs/essentials/spam-policies",
      label: "Google: Spam policies for Google web search",
    },
    {
      href: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
      label: "Google: Creating helpful, reliable, people-first content",
    },
  ],
  title: "Should your practice write a page for each condition it treats?",
};
