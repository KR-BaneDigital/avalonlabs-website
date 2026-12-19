import { PostLink } from "@/components/blog/post-link";
import type { Article } from "@/lib/blog";

export const post: Article = {
  category: "Getting found",
  coverAlt:
    "A profile card drawn in faint lines, with a strand of light running down it and lighting each field in turn.",
  description:
    "A field-by-field guide to a medical practice’s Google Business Profile: name, category, address, hours and doctors’ own profiles, using Google’s own rules.",
  intro: (
    <>
      <p>
        Fill in a practice’s Google Business Profile in this order: the name
        exactly as it is on your door, the most specific category that describes
        the practice, the precise address, your real patient hours, and then a
        decision about which of your doctors should have a profile of their own.
      </p>
      <p>
        Google publishes rules for each of those fields, and breaking the one on
        names can get a profile suspended. This guide goes through the fields in
        turn, with what Google’s guidelines say about each and a checklist at
        the end.
      </p>
    </>
  ),
  keyPoints: [
    "The name is the name on your door. No specialty, city or slogan added.",
    "Use as few categories as possible, and the most specific one that completes “This practice is a…”.",
    "A doctor who sees patients at the office may have a profile of their own. Support staff may not.",
    "A practice with several doctors keeps one profile for the office and one for each doctor, named for the doctor alone.",
    "One profile for each office. Duplicates cause problems with how your details show.",
  ],
  nexus: (
    <>
      <p>
        A good profile brings patients to your website. Avalon Nexus is built so
        they can take an open time there instead of waiting for a callback, and
        it is planned to work with your Google listings so you see which ones
        bring patients who come in.
      </p>
      <p>
        Nexus is coming soon. See{" "}
        <a href="/integrations">the planned integrations</a>, or{" "}
        <a href="/waitlist">join the waitlist</a>.
      </p>
    </>
  ),
  questions: [
    {
      answer:
        "Google’s guidelines allow it for a practitioner who works with the public and can be reached at the office during stated hours. In a practice with several doctors, the office has one profile and each doctor may have their own, named with the doctor’s name only. A solo doctor is better served by one shared profile.",
      question: "Should each doctor have a separate Google Business Profile?",
    },
    {
      answer:
        "The most specific one that honestly completes the sentence “This practice is a…”. Google asks for as few categories as possible, chosen to describe the business as a whole and not as a list of everything it offers. A specific category already includes the general ones above it.",
      question: "Which category should a medical practice choose on Google?",
    },
    {
      answer:
        "No. Google’s guidelines say the name must match the name used on your door, your website and your stationery. Adding services, a location or a slogan is not permitted and can lead to suspension. Titles and degrees, such as Dr. or MD, are allowed on a practitioner’s own profile.",
      question:
        "Can we add our specialty or town to the name on our Google profile?",
    },
    {
      answer:
        "Google’s guidelines say there should be one profile for each business location, and that duplicates can cause problems with how your details appear on Maps and Search. Find out who controls each one, keep the verified profile your practice manages, and ask Google’s Business Profile support to remove the other.",
      question:
        "We found two Google profiles for one office. What should we do?",
    },
  ],
  sections: [
    {
      content: (
        <>
          <p>
            Google’s rule is that the profile name must match the real name of
            the practice, as it appears on the door, the website and what
            patients call you. The guidelines list what must stay out of it:
            taglines, services, phone numbers, web addresses and location
            details.
          </p>
          <p>
            It is tempting to add the specialty and the town to the name in the
            hope of matching more searches. Google’s wording on that is short:
            “Including unnecessary information in your business name isn’t
            permitted.” It adds that this can lead to suspension. What the
            practice is belongs in the category. Where it is belongs in the
            address.
          </p>
        </>
      ),
      id: "name",
      title: "Name: exactly what is on the door",
    },
    {
      content: (
        <>
          <p>
            The category tells Google what kind of business this is, and it is
            the field most worth five careful minutes. Google’s guidelines give
            three tests.
          </p>
          <ul>
            <li>
              <strong>Specific.</strong> Choose the most specific category that
              still describes the whole practice.
            </li>
            <li>
              <strong>“Is a”, not “has a”.</strong> The category should complete
              “This business is a…”. A practice that has an X-ray room is not an
              imaging center.
            </li>
            <li>
              <strong>Few.</strong> Use as few categories as possible. They are
              not a place for keywords.
            </li>
          </ul>
          <p>
            Why this matters for being found is covered in{" "}
            <PostLink to="how-google-ranks-local-medical-practices">
              how Google decides which practice shows on the map
            </PostLink>
            .
          </p>
        </>
      ),
      id: "category",
      title: "Category: what the practice is",
    },
    {
      content: (
        <>
          <p>
            Enter the precise street address, with the suite number on the
            second address line. Google does not accept post office boxes or
            virtual offices as a business address.
          </p>
          <p>
            Hours are the times patients can come in or reach you, not the times
            someone is in the building. Google’s guidelines add that a business
            open only by appointment, with no regular hours for the public,
            should leave hours out. Add special hours ahead of every holiday and
            closure. Then make sure the same hours are on your website and in
            your voicemail greeting, because a patient who finds two different
            answers will trust neither.
          </p>
        </>
      ),
      id: "address-and-hours",
      title: "Address and hours",
    },
    {
      content: (
        <>
          <p>
            Google treats doctors as individual practitioners and lets them have
            profiles of their own, under conditions.
          </p>
          <ul>
            <li>
              <strong>Who may have one.</strong> A practitioner who works with
              the public and can be contacted directly at the verified location
              during stated hours. Support staff should not have profiles.
            </li>
            <li>
              <strong>One each.</strong> A practitioner should not have several
              profiles to cover different specialties.
            </li>
            <li>
              <strong>Several doctors at one office.</strong> The practice has a
              profile for the office, separate from the doctors’ profiles. A
              doctor’s profile is named with the doctor’s name only, without the
              practice name. Titles and degrees may be included.
            </li>
            <li>
              <strong>One doctor, one brand.</strong> If the doctor is the only
              public-facing practitioner at the location, Google says it is best
              to share one profile with the practice, named in the form
              “Practice name: Doctor’s name”.
            </li>
          </ul>
          <p>
            Decide who looks after each doctor’s profile. A profile nobody owns
            keeps showing an old phone number long after the doctor has moved
            offices.
          </p>
        </>
      ),
      id: "practice-and-doctors",
      title: "The practice and its doctors: who gets a profile",
    },
    {
      content: (
        <>
          <p>
            Google’s guidelines say there should be only one profile for each
            business. A second one, sometimes set up long ago and forgotten, can
            cause your details to show wrongly. Search Google Maps for your
            practice name, your phone number and your address separately, and
            note every profile that comes up.
          </p>
          <p>
            Separate profiles for departments are meant for large institutions,
            such as a hospital department with its own entrance, name and
            category. A room or a service inside a practice is not a department.
          </p>
        </>
      ),
      id: "duplicates-and-departments",
      title: "Duplicates and departments",
    },
    {
      content: (
        <>
          <div className="blog-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Field</th>
                  <th scope="col">What to enter</th>
                  <th scope="col">Common mistake</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Name</th>
                  <td data-label="What to enter">
                    The name on the door and the website.
                  </td>
                  <td data-label="Common mistake">
                    Adding the specialty or the town.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Category</th>
                  <td data-label="What to enter">
                    The most specific one that fits the whole practice.
                  </td>
                  <td data-label="Common mistake">
                    A general category, or a long list used as keywords.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Address</th>
                  <td data-label="What to enter">
                    Street address, suite on the second line.
                  </td>
                  <td data-label="Common mistake">
                    A pin on the wrong building or entrance.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Hours</th>
                  <td data-label="What to enter">
                    Patient hours, with special hours for holidays.
                  </td>
                  <td data-label="Common mistake">
                    Hours that differ from the website and the voicemail.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Phone and website</th>
                  <td data-label="What to enter">
                    The front desk line, and a page where a new patient can act.
                  </td>
                  <td data-label="Common mistake">
                    A link to the homepage with no way to book.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Doctors</th>
                  <td data-label="What to enter">
                    One profile each, in the doctor’s name, with an owner.
                  </td>
                  <td data-label="Common mistake">
                    Old profiles left behind at a former office.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            The website link deserves a second look. It should lead to your{" "}
            <PostLink to="new-patient-page-questions-to-answer">
              new-patient page
            </PostLink>
            , or to a page where a patient can ask for a visit, and not to a
            homepage that makes them start over.
          </p>
        </>
      ),
      id: "checklist",
      title: "A field-by-field checklist",
    },
  ],
  seoTitle: "Google Business Profile for Medical Practices",
  slug: "google-business-profile-for-medical-practices",
  sources: [
    {
      href: "https://support.google.com/business/answer/3038177",
      label: "Google: Guidelines for representing your business on Google",
    },
    {
      href: "https://support.google.com/business/answer/7091",
      label: "Google: Tips to improve your local ranking on Google",
    },
  ],
  title: "Your Google Business Profile, field by field",
};
