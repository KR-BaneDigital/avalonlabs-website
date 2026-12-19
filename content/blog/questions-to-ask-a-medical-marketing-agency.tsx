import { PostLink } from "@/components/blog/post-link";
import type { Article } from "@/lib/blog";

export const post: Article = {
  category: "Marketing",
  coverAlt:
    "Several coloured strands of light run toward one bright point. Some fade on the way and a few arrive.",
  description:
    "Before your practice signs with a marketing agency, ask these eleven questions about ownership, reporting, fees and privacy. Good answers and warning signs.",
  intro: (
    <>
      <p>
        Before signing with a marketing agency, a practice should ask eleven
        questions in four groups: who owns the accounts, how results are
        counted, how the money and the contract work, and what happens to
        information about the people who visit your website.
      </p>
      <p>
        The questions are below, each with what a good answer sounds like and
        what should worry you. Send them to the agency in writing before the
        sales call. The way an agency answers a written question tells you a
        good deal about how it will report to you later.
      </p>
    </>
  ),
  keyPoints: [
    "The practice should own every account: the Google profile, the ad accounts, the website, the domain and the phone numbers.",
    "Ask what the agency reports. Patients who booked and came in is an answer. Views and leads alone are not.",
    "Ask to see last month’s report for another client, with the names removed, before you sign.",
    "Ask what its tracking tools receive about your website’s visitors, and take the answer to your counsel.",
  ],
  nexus: (
    <>
      <p>
        Avalon Nexus is built so a practice can see which marketing brought the
        patients who showed up, whoever runs the marketing. Avalon Labs is also
        preparing managed marketing for practices, judged by patients seen. Ask
        us these same eleven questions.
      </p>
      <p>
        Both are coming soon. Read about{" "}
        <a href="/services">the managed services</a>, or{" "}
        <a href="/waitlist">join the waitlist</a>.
      </p>
    </>
  ),
  questions: [
    {
      answer:
        "Ask who will own the accounts, how results are counted, how the fee and the advertising budget are separated, how the contract ends, and what the agency’s tracking tools collect about your website’s visitors. Ask in writing and compare the written answers of two agencies side by side.",
      question: "What should a medical practice ask a marketing agency?",
    },
    {
      answer:
        "The practice. The Google Business Profile, the ad accounts, the website, the domain name and any phone numbers should be opened in the practice’s name, with the agency added as a manager. Then the history stays with you if the agency does not.",
      question:
        "Who should own a practice’s Google profile, ad accounts and website?",
    },
    {
      answer:
        "Patients who asked for a visit, patients who came in, and what each kept visit cost, shown for each source of marketing. Views, visits to the website and leads are steps on the way. A report that stops at leads cannot tell you whether the marketing is working.",
      question: "What should a practice’s marketing agency report each month?",
    },
    {
      answer:
        "Terms differ from agency to agency, so read them before the sales call ends. Ask what happens if you want to leave at month three, what notice is needed, and what you take with you. Get the answers in the contract, not in an email.",
      question: "How long should a marketing contract for a practice be?",
    },
  ],
  sections: [
    {
      content: (
        <>
          <p>
            These four come first because they decide what you are left with if
            the relationship ends.
          </p>
          <h3>
            1. Will the Google Business Profile, the ad accounts, the website,
            the domain and any phone numbers be opened in our name?
          </h3>
          <p>
            A good answer is yes, with the agency added as a manager. Be careful
            if the agency says it is simpler to keep everything in its own
            accounts.
          </p>
          <h3>2. Can we sign in and look at any time?</h3>
          <p>
            A good answer is yes, and here is how. A report is a summary. The
            account is the record.
          </p>
          <h3>3. What do we keep if we leave?</h3>
          <p>
            A good answer lists the accounts, their history, the website and its
            content, and the phone numbers. A weak answer is “we can discuss
            that at the time”.
          </p>
          <h3>4. Who owns the words and pictures you make for us?</h3>
          <p>
            A good answer is that the practice does, once they are paid for.
          </p>
        </>
      ),
      id: "who-owns-what",
      title: "Who owns what",
    },
    {
      content: (
        <>
          <h3>5. What will you report each month?</h3>
          <p>
            Look for patients who asked for a visit and patients who came in,
            for each source. Be wary of a report built on views and leads only.
          </p>
          <h3>
            6. How do you connect a patient to the ad or listing that brought
            them?
          </h3>
          <p>
            A good answer describes a method and admits where it has gaps. The
            method matters more than the tool. The article on{" "}
            <PostLink to="which-marketing-brings-patients-in">
              which marketing brings patients in
            </PostLink>{" "}
            explains what to look for.
          </p>
          <h3>
            7. May we see last month’s report for another client, with the names
            removed?
          </h3>
          <p>
            You will be reading that layout every month. If it does not answer
            “how many patients came in”, yours will not either.
          </p>
        </>
      ),
      id: "how-results-are-counted",
      title: "How results are counted",
    },
    {
      content: (
        <>
          <h3>
            8. How much of what we pay is your fee, and how much goes to Google
            or Meta for advertising?
          </h3>
          <p>
            A good answer gives two separate figures, with the advertising paid
            from an account you can see. A single bundled number hides how much
            is being spent on your behalf.
          </p>
          <h3>9. How long is the contract, and how does it end?</h3>
          <p>
            A good answer gives the notice period and what is handed over.
            Whatever the term, know your way out before you sign.
          </p>
        </>
      ),
      id: "money-and-terms",
      title: "Money and terms",
    },
    {
      content: (
        <>
          <h3>
            10. What tracking will you add to our website, and what does each
            tool receive about our visitors?
          </h3>
          <p>
            A good answer names every tool and what it collects. A person
            reading about a condition on a practice’s website is sharing
            something sensitive. Take the written answer to your counsel before
            anything is installed.
          </p>
          <h3>
            11. Who checks an ad or a page for accuracy before it goes live?
          </h3>
          <p>
            A good answer is that the practice approves every claim about care.
            An agency that publishes first and asks later will put words in your
            doctors’ mouths.
          </p>
        </>
      ),
      id: "privacy-and-claims",
      title: "Privacy and claims",
    },
    {
      content: (
        <>
          <p>Keep this beside you when the answers come back.</p>
          <div className="blog-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Topic</th>
                  <th scope="col">A good answer</th>
                  <th scope="col">A warning sign</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Accounts</th>
                  <td data-label="A good answer">
                    In the practice’s name, agency added as manager.
                  </td>
                  <td data-label="A warning sign">
                    “It is simpler if we hold them.”
                  </td>
                </tr>
                <tr>
                  <th scope="row">Reporting</th>
                  <td data-label="A good answer">
                    Requests and kept visits for each source.
                  </td>
                  <td data-label="A warning sign">
                    Views and leads, with no visits.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Fees</th>
                  <td data-label="A good answer">
                    Fee and advertising budget shown apart.
                  </td>
                  <td data-label="A warning sign">One bundled figure.</td>
                </tr>
                <tr>
                  <th scope="row">Leaving</th>
                  <td data-label="A good answer">
                    Notice period and handover written in the contract.
                  </td>
                  <td data-label="A warning sign">
                    “We can discuss that at the time.”
                  </td>
                </tr>
                <tr>
                  <th scope="row">Tracking</th>
                  <td data-label="A good answer">
                    Every tool named, with what it collects.
                  </td>
                  <td data-label="A warning sign">
                    “The standard setup, everyone uses it.”
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ask two agencies the same eleven questions and put the written
            answers side by side. The differences are usually plain within a
            page.
          </p>
        </>
      ),
      id: "answer-sheet",
      title: "An answer sheet",
    },
  ],
  seoTitle: "11 Questions to Ask a Medical Marketing Agency",
  slug: "questions-to-ask-a-medical-marketing-agency",
  title: "Eleven questions to ask a marketing agency before you sign",
};
