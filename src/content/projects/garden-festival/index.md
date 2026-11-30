---
title: The Garden Festival
date: 2026-05-21
displayDate: February – May 2026
category: Web Development
description: The website for Winchester's Garden Festival 2026, built for a real client as a university live brief. Visitors search the programme, filter it by date and interest, find events on a map and book through Eventbrite, all from one file of event data.
status: Live
cover: ./cover.webp
coverAlt: The Garden Festival events page. A pink page with a sage-green navigation bar, date and search boxes, a row of tag buttons, and a grid of event cards with photos, dates and coloured tags.
background: ./background.webp
backgroundPosition: center
skills:
  - HTML
  - CSS
  - JavaScript
  - JSON
  - Responsive design
  - Leaflet maps
  - Eventbrite embeds
  - Client meetings
  - Wireframing
  - Adobe Photoshop
  - Deployment
links:
  - label: The live site
    url: https://www.garden-festival.co.uk/
  - label: The code on GitLab
    url: https://gitlab.com/CallumMuddle/winchester-garden-festival
featured: false
draft: false
---

## Overview

The Garden Festival is a community-led festival in and around Winchester: 17 days of open gardens, music, art, workshops, talks and walks, organised almost entirely by volunteers. For its second year, in June and July 2026, I built its website as a live brief in my second year of Creative Computing at Winchester School of Art.

![The Garden Festival 2026 logo: the festival's name inside a ring of bright flowers and leaves, on pink](./logo.webp)

The festival's logo, a ring of bright flowers on pink, represents the whole event, and the site shows it at the top of every page and in the middle of the home page.

It was my first real client and the first website I'd ever launched. Visitors can search the programme, filter it by date and interest, find events on a map and book tickets without leaving the page. Every page is built from one file of event data, so the programme can change without touching the design. The site went live in late May, a few weeks before the festival opened, and now has 46 listings.

![An open-air performance in a walled garden](./festival-performance.webp)
![Picnics on the lawn](./festival-picnic.webp)
![A nature-printing workshop](./festival-workshop.webp)

## Picking the brief

The module started with a handful of briefs from guest clients, and two caught my attention. A project manager from Electronic Arts wanted ways for players to build communities outside the game, and Stephanie Swann, who organises the festival, wanted one place online for her whole programme of events. I made a pitch video for each. [My EA pitch](https://youtu.be/W8NJ-v29x9U) gave players bronze, silver and gold ranks for sharing maps, videos and screenshots and for hosting games.

I chose the Garden Festival because it would be real: something people across Winchester would actually use, not a project that ended with the module. My web skills were limited at the time, so it was also the bigger challenge. Stephanie liked my pitch and asked me to build it.

https://youtu.be/fDgB0xHBjdk

## Research and planning

Most event apps I looked at had a row of dates under the navigation and categories to narrow things down. I kept the dates and turned the categories into tags, like the filters down the side of a shopping site, so a search, tags and a date could all be used at once. I added two ideas of my own: a 360° view of each venue, and a stamp card that rewarded visitors for going to several events.

I mapped the stakeholders by interest and influence, then planned every page and how they link together on a Miro board. I tested the navigation with a wireframe in PowerPoint, then built a bare prototype in HTML and JavaScript, with no styling, to get search working first.

![My first wireframe, with the stamp count in the corner](./plan-wireframe.webp)
![Every page and what goes on it](./plan-sitemap.webp)
![Stakeholders by interest and influence](./plan-stakeholders.webp)
![The first prototype: search, with no styling yet](./plan-prototype.webp)

## Working with the festival

I met Stephanie regularly throughout the project. For our first meeting I mocked up two layouts in Photoshop, and she chose the one with the photo on top because, in her words, "an image says 1000 words".

![Two Photoshop mock-ups: event rows on the left, and the event page with the photo on top that Stephanie chose](./mockups.webp)

Several plans changed in those meetings:

- **Bookings go through Eventbrite.** I'd planned accounts and payments, but a payment provider costs money to run. The festival already used Eventbrite, and its checkout can be embedded in a page, so visitors book in a pop-up without leaving the site or making an account. 35 of the 46 listings work this way.
- **The stamp card was dropped.** Without accounts there was nowhere to keep a visitor's stamps, and no rewards had been arranged to give out.
- **The colours** started from the festival's old website. My first styled version used a beige background to feel earthy, with green for plants and pink for flowers.

She also invited my lecturer and me on a tour of the venues, where I took 360° photos. When the full programme arrived a few weeks later, I turned it into the site's data.

![The first styled version, still with a login button](./plan-first-style.webp)
![The site in beige and green, on GitLab Pages](./site-before.webp)

## The finished site

The live site uses a soft pink with sage green and sky blue.

![The home page](./site-home.webp)
![Events, filtered by date, search and tags](./site-events.webp)
![The filter drawer, with tags grouped by type, price and experience](./site-filters.webp)
![An event page](./site-event.webp)
![The festival map](./site-map.webp)
![The gallery](./site-gallery.webp)

- **Events** shows every listing as a card with a photo, the venue, the dates and coloured tags. The date list, the search box and the tags all work together, and the filter button opens a drawer with every tag.
- **Event pages** have a photo carousel that opens full screen, the full details, a Google map, the organiser's contacts and the booking button. The background is a blurred copy of the event's photo.
- **The map** shows every event as a pin on OpenStreetMap, using Leaflet, grouped into clusters where venues are close together. Clicking a pin shows a preview with a link to the event, and the map has the same date and tag filters.
- **The gallery** builds itself from every event's photos and can be searched by event or venue.

Every page reads the same file, `events.json`. Each listing looks like this:

```json
{
  "id": "swedish-midsommar-celebration",
  "name": "Swedish Midsommar Celebration",
  "venue": "Oram’s Arbour",
  "location": {
    "street": "Clifton Rd",
    "postcode": "SO22 5BU",
    "city": "Winchester",
    "lat": 51.06497748,
    "lng": -1.322529502
  },
  "datetime": {
    "startDate": "2026-06-19",
    "endDate": "2026-06-19",
    "startTime": "17:30",
    "endTime": "20:30"
  },
  "snippet": "Celebrate midsummer Swedish style!",
  "tags": ["Performance", "Music", "Free", "Garden", "Outdoor", "Food & Drink", "Community", "Family Friendly"],
  "booking": { "type": "eventbrite", "eventbriteId": "1988079545438" },
  "media": {
    "thumbnail": "images/events/swedish-midsommar-celebration/thumb.jpg",
    "cover": "images/events/swedish-midsommar-celebration/cover.jpg",
    "gallery": ["images/events/swedish-midsommar-celebration/1.jpg", "images/events/swedish-midsommar-celebration/2.jpg"]
  },
  "cost": { "type": "free", "amount": 0, "currency": "GBP", "label": "Free, booking required" }
}
```

A listing has to pass the search, the tags and the date together. A date counts if it falls anywhere in an event's run, so an exhibition that runs for a week appears on each of its days:

```javascript
function eventMatchesDate(event, selectedDateValue) {
  if (selectedDateValue === "all") return true;

  const start = new Date(`${event.datetime.startDate}T00:00:00`);
  const end = new Date(`${event.datetime.endDate}T23:59:59`);
  const target = new Date(`${selectedDateValue}T12:00:00`);

  return target >= start && target <= end;
}

function getFilteredEvents() {
  const term = searchInput.value.trim();

  return allEvents.filter((event) => {
    return (
      eventMatchesSearch(event, term) &&
      eventMatchesTags(event) &&
      eventMatchesDate(event, selectedDate)
    );
  });
}
```

## On a phone

Most visitors would check the site on a phone, often while travelling between events, and many were older visitors less used to sites like this. My first layouts worked on a laptop but were far too cluttered on a small screen, and my lecturers suggested simplifying the navigation. I swapped the row of date buttons for a drop-down list and moved most of the tags into a filter drawer, which keeps a phone screen clear. On phones the menu folds into a side panel and the map's preview sits along the bottom. I also kept animation to a minimum, with clear spacing and buttons in consistent places.

![The site on a phone: events, the filter drawer, an event page and the map](./site-mobile.webp)

## Going live

I built and tested the site on GitLab Pages, which caught me out early: links that worked on my laptop broke online, because the server treats capital letters in file names as different. Renaming everything to lower case fixed it.

For launch the site moved to the festival's own domain. Getting the right login details for the hosting took longer than expected, but once we had them I uploaded it with FileZilla and it went smoothly. It was nerve-racking: everything I'd built before had been a prototype on my own computer, and this was a real address that people across Winchester would use.

## Looking back

Seeing the site go live was the most rewarding part: it's a real site that people used to plan their visits. Keeping the events in one JSON file paid off, because loading the full programme took a few days rather than a redesign, and changing an event is a quick edit.

Two of my early ideas didn't make it. The 360° viewer is built, using Pannellum, but it's switched off on the live site, and none of the final listings has a panorama. The stamp card would need accounts. Both point to my next step, a back end with a database and logins, so events could be managed live instead of by editing a file.

## Visit the site

[Visit the live site](https://www.garden-festival.co.uk/)
[View the code](https://gitlab.com/CallumMuddle/winchester-garden-festival)
[See the earlier version](https://winchester-garden-festival-aeaea6.gitlab.io/)

The earlier version is the beige build, still on GitLab Pages.
