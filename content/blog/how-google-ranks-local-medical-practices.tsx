import { PostLink } from "@/components/blog/post-link";
import type { Article } from "@/lib/blog";

export const post: Article = {
  category: "Getting found",
  coverAlt:
    "A faint street map with several dim points and one bright point, where strands of light arrive from every side.",
  description:
    "Google says local results rest on relevance, distance and prominence. Here is what each means for a practice and what your team can change this week.",
  intro: (
    <>
      <p>
        When someone searches for a dermatologist near them, Google builds the
        map and the short list of practices under it from Business Profiles.
        Google says it orders those results mainly by three things: how well a
        profile matches the search, how far the business is from the person
        searching, and how well known the business is.
      </p>
      <p>
        You cannot buy a better place in those results. You can make the first
        factor right this week, and build the third one steadily. This article
        goes through each, using Google’s own description, and ends with a
        thirty-minute check.
      </p>
    </>
  ),
  keyPoints: [
    "Google names three factors for local results: relevance, distance and prominence.",
    "Nobody can pay Google for a better place in local results.",
    "Relevance is the factor your office controls today: the right category, real services, correct hours and a complete profile.",
    "Prominence is earned slowly, through reviews and through other websites that link to your practice.",
    "Distance depends on where the patient is. A correct address is all you can do about it, and all you should.",
  ],
  nexus: (
    <>
      <p>
        Being found is the first step. Avalon Nexus is built for the next one: a
        patient who finds your practice can take an open time on your website
        instead of waiting for a callback, and you see which marketing brought
        the patients who showed up.
      </p>
      <p>
        Nexus is coming soon. See{" "}
        <a href="/integrations">
          how it is planned to work with your Google listings
        </a>
        , or <a href="/waitlist">join the waitlist</a>.
      </p>
    </>
  ),
  questions: [
    {
      answer:
        "No. Google states that there is no way to request or pay for a better local ranking. Local results come from Business Profiles and are ordered mainly by relevance, distance and prominence. What a practice can do is keep its profile complete and accurate, and earn reviews.",
      question: "Can a practice pay Google to rank higher on the map?",
    },
    {
      answer:
        "Reviews are part of prominence, which is one factor of three. The person searching may be closer to the other practice, or its profile may match the search more exactly, for example through a more specific category. Check your category and how complete your profile is before anything else.",
      question:
        "Why does another practice outrank us when our reviews are better?",
    },
    {
      answer:
        "Google says that more reviews and positive ratings can help a business’s local ranking. The steady way to earn them is to ask every patient the same way after a visit and to reply to the reviews you receive, without saying anything about a patient.",
      question: "Do reviews affect where a practice shows on Google Maps?",
    },
    {
      answer:
        "No. Google’s guidelines say the name must match the real name on your door and your website. Adding a specialty, a city or a slogan to the name is not permitted and can lead to the profile being suspended. Put that information in the category, the services and the description.",
      question:
        "Should we add our specialty or city to the practice name on Google?",
    },
  ],
  sections: [
    {
      content: (
        <>
          <p>
            Google publishes how it describes each factor. It also says it keeps
            the details of the ranking private, so treat anyone who claims to
            know the exact formula with care.
          </p>
          <div className="blog-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Factor</th>
                  <th scope="col">What Google says it means</th>
                  <th scope="col">What a practice controls</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Relevance</th>
                  <td data-label="What Google says it means">
                    How well a Business Profile matches what someone is
                    searching for.
                  </td>
                  <td data-label="What a practice controls">
                    The category, the services listed, and how complete and
                    accurate the profile is.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Distance</th>
                  <td data-label="What Google says it means">
                    How far each business is from the person who is searching.
                  </td>
                  <td data-label="What a practice controls">
                    Only that the address is right and each office has its own
                    profile.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Prominence</th>
                  <td data-label="What Google says it means">
                    How well known the business is, including how many websites
                    link to it and how many reviews it has.
                  </td>
                  <td data-label="What a practice controls">
                    The reviews you earn and answer, and the websites that list
                    your practice.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            On paying for position, Google is blunt: “There’s no way to request
            or pay for a better local ranking on Google.”
          </p>
        </>
      ),
      id: "three-factors",
      title: "The three things Google says it weighs",
    },
    {
      content: (
        <>
          <p>
            Relevance is where most practices have easy work left. Google can
            only match your profile to a search if the profile says exactly what
            the practice is.
          </p>
          <ul>
            <li>
              <strong>Choose the most specific category.</strong> Google’s
              guidelines ask for the category that completes the sentence “This
              business is a…”. A practice that is a pediatric dentist should not
              sit under a general heading.
            </li>
            <li>
              <strong>List the services you really offer.</strong> Use the words
              patients use. Leave out anything you would refer elsewhere.
            </li>
            <li>
              <strong>Fill in every field.</strong> Address, phone, website,
              hours and special hours for holidays. Google says complete and
              accurate profiles are more likely to appear.
            </li>
            <li>
              <strong>Leave the name alone.</strong> It has to match the name on
              your door. Extra words in the name can get a profile suspended.
            </li>
          </ul>
        </>
      ),
      id: "relevance",
      title: "Relevance: say exactly what the practice is",
    },
    {
      content: (
        <>
          <p>
            Distance is measured from the person searching, so the same search
            gives different results on the other side of town. A practice four
            blocks from the patient can outrank a better-known one four miles
            away. That is the system working as designed.
          </p>
          <p>
            Two things follow. Check that your pin sits on the right building
            and that the suite number is on the second address line. And give
            every office its own complete profile, because each one competes
            only in its own neighborhood. Do not invent locations. Google’s
            guidelines rule out virtual offices and mailboxes.
          </p>
        </>
      ),
      id: "distance",
      title: "Distance: the part you cannot move",
    },
    {
      content: (
        <>
          <p>
            Prominence is the slow one. Google ties it to how well known the
            business is, and names two signals a practice can work on.
          </p>
          <ul>
            <li>
              <strong>Reviews.</strong> Ask every patient the same way, at the
              same point after a visit. Reply to what you receive. Never say
              anything in a reply that confirms someone is your patient, and ask
              your counsel what privacy rules allow.
            </li>
            <li>
              <strong>Websites that link to you.</strong> Start with the ones
              that should already list you: the hospital where your doctors have
              privileges, insurers’ directories, your professional society, the
              local chamber. Check that each shows your current name, address,
              phone and website.
            </li>
          </ul>
          <p>
            None of this moves in a week. It is also the part a competitor
            cannot copy in a week. To see whether it is paying off in visits and
            not only in views, read{" "}
            <PostLink to="which-marketing-brings-patients-in">
              how to tell which marketing brings patients in
            </PostLink>
            .
          </p>
        </>
      ),
      id: "prominence",
      title: "Prominence: earned slowly",
    },
    {
      content: (
        <>
          <p>Give one person thirty minutes and this list.</p>
          <ol>
            <li>
              Open your Business Profile. Is it verified, and does someone at
              the practice own the login?
            </li>
            <li>
              Read the primary category out loud after “This practice is a…”. If
              a more specific one fits, change it.
            </li>
            <li>
              Compare the name, address and phone with your front door and your
              website. They should match exactly.
            </li>
            <li>
              Check the hours, then add special hours for the next two holidays.
            </li>
            <li>
              Follow the website link and the appointment link. Each should land
              on a page where a new patient can act.
            </li>
            <li>Reply to any review from the last three months.</li>
            <li>
              Write down three websites that should list your practice. Look at
              each and note what is wrong.
            </li>
          </ol>
          <p>
            Then search for your specialty and town from somewhere other than
            the office. Note who appears, but do not chase it daily. The result
            changes with where the searcher stands.
          </p>
        </>
      ),
      id: "thirty-minute-check",
      title: "A thirty-minute check for this week",
    },
  ],
  seoTitle: "How Google Ranks Local Medical Practices",
  slug: "how-google-ranks-local-medical-practices",
  sources: [
    {
      href: "https://support.google.com/business/answer/7091",
      label: "Google: Tips to improve your local ranking on Google",
    },
    {
      href: "https://support.google.com/business/answer/3038177",
      label: "Google: Guidelines for representing your business on Google",
    },
  ],
  title: "How Google decides which practice shows on the map",
};
