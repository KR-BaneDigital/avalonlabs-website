import { PostLink } from "@/components/blog/post-link";
import type { Article } from "@/lib/blog";

export const post: Article = {
  category: "Getting found",
  coverAlt:
    "A profile card drawn in faint lines, with a strand of light running down it and lighting each field in turn.",
  description:
    "A doctor’s page should let a patient decide in a minute: who this is, what they treat, where and when, and how to get in. Here are the eleven parts.",
  intro: (
    <>
      <p>
        A doctor’s page answers the questions a patient asks about a person
        before trusting them: who is this, are they qualified, do they treat my
        problem, where and when do they see patients, and how do I get in. Each
        doctor gets one page, at its own address, with those answers as plain
        text.
      </p>
      <p>
        The same page does a second job. Google says it wants readers to be able
        to tell who is behind what they read, and AI assistants answer “who
        treats this near me” from pages they can reach. For both, a doctor’s
        page is where the facts about the person live.
      </p>
    </>
  ),
  keyPoints: [
    "Give each doctor one page of their own, with the facts as text, not as a picture or a PDF.",
    "State name and credentials, training, conditions treated, offices and days, and whether the doctor is taking new patients.",
    "Leave out adjectives, lapsed credentials and stock photos. Google names made-up credentials and AI-generated headshots as deceptive.",
    "Link to the doctor’s page from every article or condition page that doctor wrote or reviewed.",
    "Check each page twice a year and on the day anything changes, and show the date it was last reviewed.",
  ],
  nexus: (
    <>
      <p>
        A patient who has read a doctor’s page and decided is ready to act.
        Avalon Nexus is built so the next step is an open time on your own
        website, with your staff confirming each request.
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
        "Yes. One page per doctor, at its own address, gives patients, search engines and AI assistants one place that states who the person is and what they treat. A single team page with a paragraph each is harder to link to from an article, a directory or the doctor’s own Google profile.",
      question: "Does each doctor need a separate page?",
    },
    {
      answer:
        "Google says it wants readers to be able to tell who created a page, encourages accurate bylines that lead to background about the author, and gives more weight to signs of expertise and trust on topics that affect health. A doctor’s page is where that background lives for everything the doctor writes or reviews on your site.",
      question: "Does Google look at who wrote a health page?",
    },
    {
      answer:
        "Yes, in the words patients use, with the clinical terms beside them. The list answers the patient’s first question, whether this doctor treats their problem, and it lets a search engine or an assistant match the doctor to a question such as who treats sciatica nearby. Keep it to what the doctor actually sees patients for.",
      question: "Should a doctor’s page list the conditions they treat?",
    },
    {
      answer:
        "Whenever a fact changes, and on a set date twice a year whether or not you think anything has. Check the offices and days, new-patient status, insurance exceptions and certifications, then change the reviewed date on the page. A page that says a doctor is taking new patients when they are not wastes the patient’s call and yours.",
      question: "How often should we update our doctors’ pages?",
    },
  ],
  sections: [
    {
      content: (
        <>
          <p>
            Work down this list for each doctor. Everything on it is a fact the
            practice already knows.
          </p>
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
                  <th scope="row">1. Name and credentials</th>
                  <td data-label="What to write">
                    As they appear on the license, with the specialty.
                  </td>
                </tr>
                <tr>
                  <th scope="row">2. Photo</th>
                  <td data-label="What to write">
                    A real, recent photograph of the doctor.
                  </td>
                </tr>
                <tr>
                  <th scope="row">3. Board certification</th>
                  <td data-label="What to write">
                    The board’s name, only if the certification is current.
                  </td>
                </tr>
                <tr>
                  <th scope="row">4. Training</th>
                  <td data-label="What to write">
                    Medical school, residency and fellowship, with the places.
                  </td>
                </tr>
                <tr>
                  <th scope="row">5. Conditions and procedures</th>
                  <td data-label="What to write">
                    What this doctor sees patients for, in patients’ words and
                    clinical ones.
                  </td>
                </tr>
                <tr>
                  <th scope="row">6. Offices and days</th>
                  <td data-label="What to write">
                    Which office on which days.
                  </td>
                </tr>
                <tr>
                  <th scope="row">7. Who they see</th>
                  <td data-label="What to write">
                    Adults, children or both, and the languages spoken.
                  </td>
                </tr>
                <tr>
                  <th scope="row">8. Insurance</th>
                  <td data-label="What to write">
                    A link to the practice’s list, and any exception for this
                    doctor.
                  </td>
                </tr>
                <tr>
                  <th scope="row">9. New patients</th>
                  <td data-label="What to write">
                    Whether the doctor is taking them, and how to request a
                    visit.
                  </td>
                </tr>
                <tr>
                  <th scope="row">10. In their own words</th>
                  <td data-label="What to write">
                    Three or four sentences on how they practice.
                  </td>
                </tr>
                <tr>
                  <th scope="row">11. Last reviewed</th>
                  <td data-label="What to write">The month and the year.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Part ten is the only one that takes writing, and it is the one
            patients remember. Ask the doctor two questions and type up the
            answers: what do you want a new patient to know before the first
            visit, and what do you usually try first?
          </p>
        </>
      ),
      id: "eleven-parts",
      title: "The eleven parts",
    },
    {
      content: (
        <>
          <ul>
            <li>
              <strong>Adjectives.</strong> “Leading”, “renowned” and “top” tell
              a patient nothing they can check.
            </li>
            <li>
              <strong>Awards that were paid for.</strong> If the practice bought
              the plaque, leave it off.
            </li>
            <li>
              <strong>Credentials that have lapsed.</strong> List what is true
              today.
            </li>
            <li>
              <strong>Stock or generated photos.</strong> Google’s guidance
              names made-up credentials and AI-generated headshots as deceptive
              authorship.
            </li>
            <li>
              <strong>Promises about results,</strong> and patient stories used
              without written permission. Ask your counsel about both.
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
            Google’s guidance on helpful content asks whether it is clear who
            wrote a page, and encourages bylines that lead to background about
            the author. It also asks whether content was written or reviewed by
            someone who knows the topic well, and says its systems weigh
            expertise and trust more heavily on topics that affect health.
          </p>
          <p>
            A practice already has the experts. What is usually missing is the
            link. On every article and every{" "}
            <PostLink to="condition-pages-for-medical-practices">
              condition page
            </PostLink>{" "}
            a doctor wrote or checked, add one line, “Reviewed by Dr. [name]”,
            and link the name to that doctor’s page.
          </p>
        </>
      ),
      id: "byline",
      title: "Make it the byline for everything the doctor reviews",
    },
    {
      content: (
        <>
          <p>
            A doctor is listed in more places than the practice controls. Give
            one person fifteen minutes per doctor to compare them with the
            website.
          </p>
          <ol>
            <li>
              The doctor’s own Google profile, if there is one. See{" "}
              <PostLink to="google-business-profile-for-medical-practices">
                who gets a profile
              </PostLink>
              .
            </li>
            <li>The state license lookup.</li>
            <li>Each hospital where the doctor has privileges.</li>
            <li>The directories of your three largest insurance plans.</li>
            <li>Any review site that shows up when you search the name.</li>
          </ol>
          <p>
            Name, credentials, specialty, office address and phone should match
            the doctor’s page exactly. Where they do not, fix the website first,
            then ask each directory to correct its copy.
          </p>
        </>
      ),
      id: "same-everywhere",
      title: "Keep it the same everywhere",
    },
    {
      content: (
        <>
          <p>
            When a doctor joins, publish the page before the first day, so the
            first patients who look them up find something. When a doctor
            leaves, change the page the same day. Say that they no longer see
            patients at the practice and who their patients should ask for now.
            A page left as it was sends patients to book with someone who is not
            there.
          </p>
        </>
      ),
      id: "joins-and-leaves",
      title: "When a doctor joins or leaves",
    },
  ],
  seoTitle: "What a Doctor’s Page on Your Website Should Say",
  slug: "what-a-doctors-page-should-say",
  sources: [
    {
      href: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
      label: "Google: Creating helpful, reliable, people-first content",
    },
  ],
  title: "What a doctor’s page on your website should say",
};
