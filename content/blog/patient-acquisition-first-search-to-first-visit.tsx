import { PostLink } from "@/components/blog/post-link";
import type { Article } from "@/lib/blog";

export const post: Article = {
  category: "Patient acquisition",
  coverAlt:
    "Five points of light along one line, with strands of light leaving the line between them.",
  description:
    "Patient acquisition is more than marketing. Follow a new patient through five steps, from first search to first visit, and find where your practice loses them.",
  intro: (
    <>
      <p>
        Ask most practices how they bring in new patients and you will hear
        about marketing: the website, the Google listing, the ads, the referral
        lunches. All of that matters. None of it is the finish line.
      </p>
      <p>
        A patient is not acquired when they find you. They are acquired when
        they sit down for their first visit. Between those two moments there are
        five steps, and a practice can lose the patient at any of them. This
        guide walks through each step, shows where the losses usually hide, and
        gives you a simple way to count your own.
      </p>
    </>
  ),
  keyPoints: [
    "A patient is acquired when they attend a first visit, not when they find your website.",
    "There are five steps between the search and the visit, and a practice can lose the patient at each one.",
    "Most losses happen at the handoffs between tools and people, not in the marketing.",
    "Count your own five numbers for a month before you spend more on being found.",
  ],
  nexus: (
    <>
      <p>
        Avalon Nexus is being built around this whole path instead of one step
        of it. The website, the booking, the front desk’s list and the messages
        to the patient share one record, so a request does not have to be
        retyped or chased between tools.
      </p>
      <p>
        Nexus is coming soon. See <a href="/nexus">how the pieces fit</a>, or{" "}
        <a href="/waitlist">join the waitlist</a> to hear when early access
        opens.
      </p>
    </>
  ),
  sections: [
    {
      content: (
        <>
          <p>
            Patient acquisition is everything a practice does to turn a person
            who needs care into a patient who attends a first visit. Marketing
            is the first part of it. The rest happens on your website, on your
            phones and at your front desk.
          </p>
          <p>
            That definition changes what you measure. A practice that counts
            website visits or phone calls is measuring attention. A practice
            that counts attended first visits is measuring acquisition. The two
            numbers can move in opposite directions, which is how a busy
            marketing report and a quiet schedule end up in the same month.
          </p>
        </>
      ),
      id: "what-it-means",
      title: "What patient acquisition actually means",
    },
    {
      content: (
        <>
          <p>
            Whatever your specialty, a new patient goes through the same five
            steps. Each one has its own way of going wrong.
          </p>
          <h3>1. They find you</h3>
          <p>
            It starts with a search, a map listing, an insurance directory or a
            friend’s recommendation. What the patient sees first is rarely your
            website. It is your listing: the name, the hours, the phone number
            and the reviews.
          </p>
          <p>
            <strong>Where it breaks:</strong> hours that are wrong, a phone
            number that rings a line nobody answers, or a listing that never
            says which problems you treat.
          </p>
          <h3>2. They decide you might be right</h3>
          <p>
            Now they are on your website with a handful of questions. Do you
            treat my problem? Do you take my insurance? Where are you, and how
            soon can I be seen?
          </p>
          <p>
            <strong>Where it breaks:</strong> the answers exist but take five
            pages to find, or the only next step is a general contact form.
          </p>
          <h3>3. They ask for a visit</h3>
          <p>
            They call, fill in a form or pick a time online. This is the moment
            in the whole path when the patient most wants to be yours.
          </p>
          <p>
            <strong>Where it breaks:</strong> the office is closed, the line is
            busy, or the form ends with a promise that someone will call back.
          </p>
          <h3>4. Your front desk confirms</h3>
          <p>
            Someone on your team picks up the request, checks the schedule and
            the insurance, and gives the patient a firm time.
          </p>
          <p>
            <strong>Where it breaks:</strong> phone tag, missing details, or a
            slot that was taken while the message sat in an inbox.
          </p>
          <h3>5. They show up</h3>
          <p>
            Between the confirmation and the visit there may be days or weeks.
            Reminders, directions, forms and a clear answer about coverage all
            belong here.
          </p>
          <p>
            <strong>Where it breaks:</strong> silence. A patient who hears
            nothing after booking has plenty of time to book somewhere else, or
            simply to forget.
          </p>
        </>
      ),
      id: "five-steps",
      title: "The five steps every new patient takes",
    },
    {
      content: (
        <>
          <p>
            Look at where each break happens. Almost none of them are about
            being found. They happen where one tool or one person hands the
            patient to the next: the listing to the website, the website to the
            phone, the voicemail to the callback, the booking to the reminder.
          </p>
          <p>
            Many practices run each step with a different product from a
            different company. The website does not know what the phone system
            heard. The booking form does not know what the schedule has open.
            The reminder tool does not know what the front desk promised. Every
            gap between them is covered by a person retyping, remembering or
            calling back, usually while checking in the patients who are already
            standing at the desk.
          </p>
          <p>
            This is why spending more on marketing so often disappoints. It
            sends more people into the top of a path that leaks further down.
          </p>
        </>
      ),
      id: "handoffs",
      title: "Why the handoffs matter more than the marketing",
    },
    {
      content: (
        <>
          <p>
            You do not need an industry benchmark to find your leak. You need
            five numbers from your own practice, counted the same way for one
            month.
          </p>
          <div className="blog-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Count</th>
                  <th scope="col">What it tells you</th>
                  <th scope="col">Where to find it</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">New visitors</th>
                  <td data-label="What it tells you">
                    How many people found your listing or website
                  </td>
                  <td data-label="Where to find it">
                    Your Google Business Profile and website reports
                  </td>
                </tr>
                <tr>
                  <th scope="row">New-patient inquiries</th>
                  <td data-label="What it tells you">
                    How many asked for a visit by call, form or request
                  </td>
                  <td data-label="Where to find it">
                    Phone log, form inbox, booking tool
                  </td>
                </tr>
                <tr>
                  <th scope="row">Same-day replies</th>
                  <td data-label="What it tells you">
                    How many heard back from a person that business day
                  </td>
                  <td data-label="Where to find it">
                    Call log and message timestamps
                  </td>
                </tr>
                <tr>
                  <th scope="row">First visits scheduled</th>
                  <td data-label="What it tells you">
                    How many were given a firm time
                  </td>
                  <td data-label="Where to find it">Your scheduling system</td>
                </tr>
                <tr>
                  <th scope="row">First visits attended</th>
                  <td data-label="What it tells you">
                    How many became patients
                  </td>
                  <td data-label="Where to find it">Your scheduling system</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Write the five numbers in a row. The biggest drop between two
            neighbors is your leak. The first number is the hardest to pin down
            and the least important, so if you can only count four, count the
            last four.
          </p>
        </>
      ),
      id: "count-your-own",
      title: "Count your own five numbers",
    },
    {
      content: (
        <>
          <p>
            Once you can see the drop, the fix is usually specific and
            unglamorous.
          </p>
          <ul>
            <li>
              <strong>Few visitors become inquiries.</strong> The problem is the
              decision step. Put the answers on one page: what you treat, which
              insurance you take, where you are and how soon someone can be
              seen. Then make the next step a time, not a form.
            </li>
            <li>
              <strong>Inquiries go unanswered.</strong> Look at when they
              arrive. Requests that come in after closing need somewhere to go
              other than voicemail. Our guide to{" "}
              <PostLink to="stop-losing-new-patients-to-phone-tag">
                ending phone tag
              </PostLink>{" "}
              covers this step.
            </li>
            <li>
              <strong>Answered inquiries do not become visits.</strong> Collect
              what the front desk needs in the first request, and set a standard
              for how fast a new-patient request gets a reply. The{" "}
              <PostLink to="online-booking-medical-practice-decisions">
                nine decisions behind online booking
              </PostLink>{" "}
              are a good place to start.
            </li>
            <li>
              <strong>Scheduled visits are not attended.</strong> Confirm right
              away, remind before the day, and settle the insurance question
              before the patient is standing at the desk.
            </li>
            <li>
              <strong>
                The path holds and you need more people at the top.
              </strong>{" "}
              Now marketing money is well spent, and you can{" "}
              <PostLink to="which-marketing-brings-patients-in">
                tell which marketing is working
              </PostLink>
              .
            </li>
          </ul>
        </>
      ),
      id: "fix-the-biggest-drop",
      title: "Fix the biggest drop first",
    },
    {
      content: (
        <>
          <p>
            Whether it is a marketing agency, a booking tool or a phone service,
            ask the same question:{" "}
            <strong>
              can you show me attended first visits, not just leads?
            </strong>
          </p>
          <p>
            A vendor who can only show you their own step is asking you to do
            the connecting yourself.
          </p>
        </>
      ),
      id: "one-question",
      title: "One question to ask every vendor",
    },
  ],
  seoTitle: "Patient Acquisition: First Search to First Visit",
  slug: "patient-acquisition-first-search-to-first-visit",
  title: "Patient acquisition, from the first search to the first visit",
};
