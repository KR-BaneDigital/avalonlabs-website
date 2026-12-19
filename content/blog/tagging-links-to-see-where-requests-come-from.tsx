import { PostLink } from "@/components/blog/post-link";
import type { Article } from "@/lib/blog";

export const post: Article = {
  category: "Marketing",
  coverAlt:
    "Many strands of light in different colors run toward one bright point. Some fade on the way and some arrive.",
  description:
    "A tagged link tells your website which profile, email or postcard sent each visitor. Three labels and one shared sheet are enough to start today.",
  intro: (
    <>
      <p>
        A tagged link is your normal web address with a short label on the end
        that says where the link was published. Put a different label on the
        link in your Google profile, your emails, your social pages and your
        printed codes, and your website’s visitor report can tell those visitors
        apart. Three labels do the job, and nothing new has to be bought.
      </p>
      <p>
        Without tags, many of those visits arrive looking the same, and the
        monthly question of what is working gets answered by opinion. With them,
        you can at least see which doors people came through.
      </p>
    </>
  ),
  keyPoints: [
    "A tag describes where a link was published, never the person who followed it.",
    "Google’s guidance is to use three labels together every time: utm_source, utm_medium and utm_campaign.",
    "Values are case sensitive, so write everything in lowercase and keep one shared sheet of the tags you use.",
    "Tag the links you control first: your Google profile, your emails, your social pages and your printed codes.",
    "A tag shows where a website visit came from. It shows where a request came from only if your request form saves it.",
  ],
  nexus: (
    <>
      <p>
        A tag tells you which link brought a visitor. What a practice wants to
        know is which link brought a patient. Avalon Nexus is built to keep the
        source with the booking request all the way to the visit, so the two can
        be counted together.
      </p>
      <p>
        Nexus is coming soon. See <a href="/nexus">how Nexus works</a>, or{" "}
        <a href="/waitlist">join the waitlist</a>.
      </p>
    </>
  ),
  questions: [
    {
      answer:
        "It is a short label added to the end of a web address, after a question mark, that tells your website’s visitor report where the visitor found the link. Google’s guidance is to use three together every time: utm_source for the place, utm_medium for the kind of place, and utm_campaign for the effort it belongs to.",
      question: "What is a UTM tag?",
    },
    {
      answer:
        "Yes. Google says the values are case sensitive, so google and Google are counted as two different sources and your report splits in two. Pick lowercase for everything, use an underscore where you want a space, and keep every tag you have used on one shared sheet so nobody invents a second spelling.",
      question: "Do capital letters matter in a tagged link?",
    },
    {
      answer:
        "The ones you control that send the most people: the website and appointment links on your Google Business Profile, the links in your emails to patients, the button on each social page, and any QR code you print. Leave links between your own pages untagged. Ask your agency how the paid ads are labelled.",
      question: "Which links should a practice tag first?",
    },
    {
      answer:
        "No. A tag should describe where the link was published and nothing about the person who followed it. Never put a name, an email address, a phone number, a condition or an appointment detail in a web address. Addresses are kept in browser histories, server logs and reports that many people and companies can read.",
      question: "Is it safe to put patient details in a link tag?",
    },
  ],
  sections: [
    {
      content: (
        <>
          <p>
            Google’s help page for these labels says to use three of them
            together whenever you tag a link.
          </p>
          <div className="blog-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Label</th>
                  <th scope="col">What it answers</th>
                  <th scope="col">Examples</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">utm_source</th>
                  <td data-label="What it answers">
                    Which place sent the visitor?
                  </td>
                  <td data-label="Examples">
                    google, facebook, newsletter, postcard
                  </td>
                </tr>
                <tr>
                  <th scope="row">utm_medium</th>
                  <td data-label="What it answers">
                    What kind of place is it?
                  </td>
                  <td data-label="Examples">organic, email, social, print</td>
                </tr>
                <tr>
                  <th scope="row">utm_campaign</th>
                  <td data-label="What it answers">
                    Which effort does the link belong to?
                  </td>
                  <td data-label="Examples">
                    profile_website, january_newsletter, new_office_mailer
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>A finished link looks like this, on one line:</p>
          <blockquote>
            <p>
              www.example.com/new-patients?
              <wbr />
              utm_source=google&amp;
              <wbr />
              utm_medium=organic&amp;
              <wbr />
              utm_campaign=profile_website
            </p>
          </blockquote>
          <p>
            The page still opens exactly as before. The part after the question
            mark is read by the visitor report and ignored by the page.
          </p>
        </>
      ),
      id: "three-labels",
      title: "Three labels are enough",
    },
    {
      content: (
        <>
          <p>
            Tags fail when two people spell the same thing two ways. Before you
            tag anything, start a sheet with one row for each place a link
            lives. Here is a first version to copy.
          </p>
          <div className="blog-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Where the link lives</th>
                  <th scope="col">source</th>
                  <th scope="col">medium</th>
                  <th scope="col">campaign</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Google profile, website link</th>
                  <td data-label="source">google</td>
                  <td data-label="medium">organic</td>
                  <td data-label="campaign">profile_website</td>
                </tr>
                <tr>
                  <th scope="row">Google profile, appointment link</th>
                  <td data-label="source">google</td>
                  <td data-label="medium">organic</td>
                  <td data-label="campaign">profile_appointment</td>
                </tr>
                <tr>
                  <th scope="row">Monthly email to patients</th>
                  <td data-label="source">newsletter</td>
                  <td data-label="medium">email</td>
                  <td data-label="campaign">january_newsletter</td>
                </tr>
                <tr>
                  <th scope="row">Facebook page button</th>
                  <td data-label="source">facebook</td>
                  <td data-label="medium">social</td>
                  <td data-label="campaign">page_button</td>
                </tr>
                <tr>
                  <th scope="row">Postcard QR code</th>
                  <td data-label="source">postcard</td>
                  <td data-label="medium">print</td>
                  <td data-label="campaign">new_office_mailer</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Paid ads are the exception. Ad platforms have their own ways of
            labelling links, so ask your agency how yours are tagged and add
            what they tell you to the same sheet.
          </p>
        </>
      ),
      id: "one-sheet",
      title: "Keep one sheet",
    },
    {
      content: (
        <>
          <ol>
            <li>
              <strong>Lowercase, always.</strong> Google says the values are
              case sensitive: “google” and “Google” become two sources.
            </li>
            <li>
              <strong>No spaces.</strong> Use an underscore between words.
            </li>
            <li>
              <strong>Describe the place, never the person.</strong> No name, no
              email, no phone number, nothing about a condition or a visit.
            </li>
            <li>
              <strong>Tag links that bring people in.</strong> Links between
              your own pages need no tag.
            </li>
            <li>
              <strong>Test each one.</strong> Open the tagged link yourself and
              check that the right page appears.
            </li>
          </ol>
          <p>
            The third rule is the one that matters most. A web address is copied
            into histories, logs and reports. The same care applies to anything
            you send an ad platform:{" "}
            <PostLink to="which-marketing-brings-patients-in">
              keep patient details out of it
            </PostLink>
            .
          </p>
        </>
      ),
      id: "five-rules",
      title: "Five rules for writing tags",
    },
    {
      content: (
        <>
          <p>
            Your website’s visitor report has a view by source or by campaign.
            After a month of tagged links, it will show how many visits each row
            of your sheet sent. If nobody at the practice knows where that
            report is, ask whoever built the website.
          </p>
          <p>
            Be clear about the limit. A tag tells you where a visit to the
            website came from. It tells you where a request came from only if
            your request form saves the tag along with the request. Ask your web
            person one question:
          </p>
          <blockquote>
            <p>
              “Can our request form save the source and campaign labels with
              each request, and nothing else about the visitor?”
            </p>
          </blockquote>
          <p>
            If the answer is yes, you can count requests by source, and then the
            visits that followed. That is the count worth having, and{" "}
            <PostLink to="which-marketing-brings-patients-in">
              this article walks through it
            </PostLink>
            .
          </p>
        </>
      ),
      id: "reading-the-result",
      title: "Where to see the result, and its limit",
    },
  ],
  seoTitle: "Tag Your Links to See Where Requests Come From",
  slug: "tagging-links-to-see-where-requests-come-from",
  sources: [
    {
      href: "https://support.google.com/analytics/answer/10917952",
      label: "Google Analytics: Collect campaign data with custom URLs",
    },
  ],
  title: "How to tag your links so you can see where requests come from",
};
