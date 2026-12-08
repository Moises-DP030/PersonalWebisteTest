# AI Notes

## Tools I used
I used the Copilot SDK agent with the GPT-5.6 Luna model.

I gave it basic instructions to make a webpage that I could use as a personal portfolio for my projects.

## What it got right

I was really surprised by how fast it created the structure for the website, and it even came up with its own design. It saved me a lot of time by writing a lot of the JavaScript for the functionality of the webpage, which means I can make changes to the design with minimal effort.

## What it got wrong 
At first, it kept thinking I was making a webpage for video games, and any change I asked it to make, it would build around video games. I was trying to make a more minimalistic and user-friendly webpage, but it kept adding more things about video games. I fixed it by writing a more detailed prompt about the design, the structure, and how the user experience should feel.

It kept adding links throughout the HTML code that I didn't ask for, and when I changed them to the links I actually needed, the agent would change them again on any later change. I would ask it to change the design of the buttons, but for some reason it would change them completely, even the link. I fixed it by doing it myself, changing the links and the design. Later, I used the one I made as an example and asked the agent to do something similar for the others I wanted to change, so I wouldn't have to do them one by one, saving me time.

I asked the agent to help me make the website resize so it would fit any screen it is opened on. But it wasn't working because it was just zooming in and not really resizing the components on the page. I had to search for how it works on other webpages so I could come up with a concrete explanation of what I wanted the agent to do.

When I published the page, in GitHub, the link for linkedin would not work. So I had to search why would a www.page, would not work in a Github published page. Then after understanding why I had to use a https:// URL, I fixed it iside the HTML code, and asked the agent to verify that it was correct. A www. address only works if you buy a custom domain and point it at GitHub Pages.

I started to have problems anagain with the linkedin link, since it opened two tabs, it opened the link in the same tab as the page, and a new one for the same link. I did ask the agent to identify any problem, and explained the results, but still, the problem persisted. A few edits on the HTML code and asking the agent to revise it, it worked.


## What I had to understand myself

I forgot to ask the agent to write comments on the blocks of code it wrote so I wouldn't get lost.

I had to understand how to use CSS and JavaScript to change things in the design on my own, so I could use that as an example. Like 
having to understand how did actually CSS, JavaScript, and HTML could connect with each other to control the design of the webpage, but also the functionality of the design. HTML mainly being the structure, and JavaScript, and CSS being the functionality and design.

I had to understand how publishing a webpage trough Github worked, and also how making changes to the code and updating the webpage was managed.

## What I'd do differently

I think I would do more research about what I want to do and how, before starting the project. That way, I would have a clearer path for how to make it.
