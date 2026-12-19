import { PostLink } from "@/components/blog/post-link";
import type { Article } from "@/lib/blog";

export const post: Article = {
  category: "Getting found",
  coverAlt:
    "Strands of light run from several small pages into one panel of text lines, where a single line is lit.",
  description:
    "When a patient asks an AI assistant to find a doctor, it reads public web pages. Here is what it can see about your practice and how to keep it accurate.",
  intro: (
    <>
      <p>
        When a patient asks an AI assistant who treats knee pain nearby, the
        assistant answers from pages it can reach on the public web: your
        website, your Google profile, directories and review sites. It cannot
        see your schedule, your phone system or your records.
      </p>
      <p>
        So the work is plain. State the facts a patient asks about as text on
        your own website, keep them the same everywhere else, and make sure your
        website is not turning the assistants’ crawlers away. Google and OpenAI
        have both published what they look for, and neither asks for tricks.
      </p>
    </>
  ),
  keyPoints: [
    "AI assistants answer from public pages they can reach. They do not see your schedule or your records.",
    "Google says its AI answers rest on the same ranking and quality systems as ordinary search. No special file or markup is needed.",
    "ChatGPT search can only show a website that allows OpenAI’s search crawler, OAI-SearchBot.",
    "Put the facts patients ask about in plain text: what you treat, who treats it, where, which insurance, and how to become a patient.",
    "Once a month, ask the assistants what a patient would ask. When an answer is wrong, fix the page it came from.",
  ],
  nexus: (
    <>
      <p>
        An assistant can send a patient to your website. What happens there
        decides whether they become your patient. Avalon Nexus is built so they
        can take an open time on the spot instead of filling in a contact form
        and waiting for a call.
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
        "Not for Google. Google says its Search ignores such files and that no new machine-readable file or special markup is needed for its AI features. Making one for other services is fine, but it is not what gets a practice mentioned. Clear, accurate pages that can be crawled are.",
      question: "Does a practice website need an llms.txt file for AI search?",
    },
    {
      answer:
        "No. An assistant reads public pages. It cannot see your schedule unless your website shows open times to everyone. If your site only offers a contact form, the best an assistant can tell a patient is to call you.",
      question: "Can an AI assistant see our real appointment availability?",
    },
    {
      answer:
        "Find the page the assistant cited, or the page most likely behind the answer, and correct it. Start with your own website, then your Google profile, then directories. Assistants answer from sources, so the lasting fix is at the source. Recheck the next month.",
      question:
        "How do we fix a wrong answer an AI assistant gives about our practice?",
    },
    {
      answer:
        "It is a choice with a cost. OpenAI says a site that opts out of its search crawler will not be shown in ChatGPT search answers. Its crawler for training models is a separate setting. Decide each one on purpose, and know what your website does today.",
      question: "Should we block AI crawlers from our website?",
    },
  ],
  sections: [
    {
      content: (
        <>
          <p>
            An assistant with web search works in roughly three steps. It turns
            the patient’s question into searches, reads the pages that come
            back, and writes an answer, usually with links to where it read
            things.
          </p>
          <p>
            That has two consequences for a practice. If a fact is not written
            on a page the assistant can reach, the assistant does not know it.
            And if two pages disagree, for example your website and an old
            directory listing, the assistant may repeat the wrong one with
            complete confidence.
          </p>
        </>
      ),
      id: "where-answers-come-from",
      title: "Where an assistant’s answer comes from",
    },
    {
      content: (
        <>
          <p>
            Google has published a guide for website owners on its AI answers.
            Its main points are short.
          </p>
          <ul>
            <li>
              The AI features are built on the same ranking and quality systems
              as ordinary search. What helps a page there helps it here.
            </li>
            <li>
              Useful, original content matters most: a point of view and
              first-hand knowledge, not a rewording of what every other site
              says.
            </li>
            <li>
              Information should be accurate and kept current, on pages with
              clear headings and sections.
            </li>
            <li>
              Nothing new has to be added for AI. In Google’s words, “there’s no
              special schema.org markup you need to add.”
            </li>
            <li>
              For a local business, it points to keeping the Google Business
              Profile up to date.
            </li>
          </ul>
          <p>
            For how that profile is used in ordinary local results, see{" "}
            <PostLink to="how-google-ranks-local-medical-practices">
              how Google decides which practice shows on the map
            </PostLink>
            .
          </p>
        </>
      ),
      id: "what-google-says",
      title: "What Google says about its own AI answers",
    },
    {
      content: (
        <>
          <p>
            A crawler is the program that fetches your pages. A small file on
            your website called robots.txt tells each crawler what it may read.
            OpenAI publishes what each of its crawlers is for.
          </p>
          <div className="blog-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Crawler</th>
                  <th scope="col">What OpenAI says it is for</th>
                  <th scope="col">If you block it</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">OAI-SearchBot</th>
                  <td data-label="What OpenAI says it is for">
                    Showing websites in ChatGPT’s search features.
                  </td>
                  <td data-label="If you block it">
                    Your site will not be shown in ChatGPT search answers.
                  </td>
                </tr>
                <tr>
                  <th scope="row">GPTBot</th>
                  <td data-label="What OpenAI says it is for">
                    Collecting content that may be used to train its models.
                  </td>
                  <td data-label="If you block it">
                    You signal that your content should not be used for
                    training. Search is a separate setting.
                  </td>
                </tr>
                <tr>
                  <th scope="row">ChatGPT-User</th>
                  <td data-label="What OpenAI says it is for">
                    Visiting a page when a person asks ChatGPT something that
                    needs it.
                  </td>
                  <td data-label="If you block it">
                    OpenAI says robots.txt rules may not apply, because a person
                    started the visit.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            You do not need to read the file yourself. Send whoever looks after
            your website one question: “Does our robots.txt or our firewall
            block Googlebot, Bingbot or OAI-SearchBot?” If the answer is yes,
            ask who decided that and when. OpenAI says a change to robots.txt
            takes about a day to show in its search results.
          </p>
        </>
      ),
      id: "letting-crawlers-in",
      title: "Letting the crawlers in",
    },
    {
      content: (
        <>
          <p>
            These are the facts a patient asks an assistant about. Each belongs
            on your website as words on a page. A picture of a list, or a PDF,
            is easy for a person and easy for a crawler to miss.
          </p>
          <ol>
            <li>
              <strong>What you treat,</strong> in the words patients use, beside
              the clinical ones.
            </li>
            <li>
              <strong>Who treats it:</strong> each doctor’s name, credentials
              and the conditions they see.
            </li>
            <li>
              <strong>Where:</strong> every office with its address, phone and
              hours.
            </li>
            <li>
              <strong>Which insurance plans you accept,</strong> as a list, with
              the date it was last checked.
            </li>
            <li>
              <strong>Whether you are taking new patients,</strong> and how to
              become one.
            </li>
            <li>
              <strong>Which languages</strong> your doctors and staff speak.
            </li>
            <li>
              <strong>What a first visit involves:</strong> what to bring and
              how long it takes.
            </li>
          </ol>
          <p>
            Then make them agree. The name, address and phone on your website
            should be identical on your Google profile and on every directory
            you can find.
          </p>
        </>
      ),
      id: "seven-facts",
      title: "Seven facts to state in plain text",
    },
    {
      content: (
        <>
          <p>
            Once a month, open two or three assistants and ask what a patient
            would ask. Use your own town and specialty.
          </p>
          <ul>
            <li>“Who treats [condition] near [town]?”</li>
            <li>“Does [practice name] take [insurance plan]?”</li>
            <li>“Is [practice name] accepting new patients?”</li>
            <li>“What are [practice name]’s hours on Saturday?”</li>
          </ul>
          <p>
            Write down every answer that is wrong or missing, and the link the
            assistant gave for it. Fix that page. Ask again next month. Never
            type anything about a real patient into an assistant.
          </p>
        </>
      ),
      id: "monthly-check",
      title: "A ten-minute check each month",
    },
  ],
  seoTitle: "What AI Assistants Read About Your Practice",
  slug: "what-ai-assistants-read-about-your-practice",
  sources: [
    {
      href: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
      label:
        "Google: Optimizing your website for generative AI features on Google Search",
    },
    {
      href: "https://developers.openai.com/api/docs/bots",
      label: "OpenAI: its crawlers and what each one is for",
    },
  ],
  title: "What AI assistants read when a patient asks for a doctor",
};
