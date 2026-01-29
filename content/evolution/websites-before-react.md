---
title: "How Websites Were Built Before React"
description: "Understanding server-rendered HTML, jQuery, and why SPAs emerged"
date: "2024-01-15"
---

## The Classic Web Stack (2000s)

Before React, most websites followed this pattern:

1. Server generates HTML
2. Browser displays HTML
3. User clicks link
4. Server generates new HTML
5. Browser displays new page

Every interaction meant a full page reload.

## The Tools

### Server-Side Rendering

Languages like PHP, Ruby, Python, and Java generated HTML on the server:

```php
<?php
  $user = getUserFromDatabase();
  echo "<h1>Welcome, " . $user->name . "</h1>";
?>
```

The server did all the work. The browser just displayed the result.

### jQuery for Interactivity

When you needed dynamic behavior, jQuery was the go-to:

```javascript
$('#button').click(function() {
  $('#content').load('page.html');
});
```

jQuery made AJAX calls, manipulated the DOM, and handled browser differences.

## The Problems

This approach had real pain points:

1. **Full page reloads were slow** - Every click meant re-downloading CSS, JS, and HTML
2. **Lost state** - Scrolling position, form data, everything reset on navigation
3. **Poor mobile experience** - Slow networks made reloads painful
4. **Complex jQuery spaghetti** - Large apps became unmaintainable

## Why SPAs Emerged

Single Page Applications (SPAs) solved these issues:

- Load once, update dynamically
- Keep state between views
- Faster perceived performance
- Better mobile experience

React, Vue, and Angular emerged to make SPAs manageable at scale.

## The Trade-offs

But SPAs introduced new problems:

- Larger JavaScript bundles
- SEO challenges
- Complexity for simple sites
- Longer initial load times

## The Modern Answer

Today, we're seeing a return to server rendering—but smarter:

- Next.js: Server components + client interactivity
- Remix: Progressive enhancement
- Astro: Partial hydration

We've come full circle, but with better tools.

## The Lesson

React didn't emerge from nowhere. It solved real problems with jQuery spaghetti and server-rendered sites. But every solution creates new trade-offs.

Understanding **why** React exists helps you choose the right tool for your project.
