export default `
<style>
.fbhr {
  max-width: 1000px;
  width: 100%;
  margin: 0 auto;
  padding: 3rem 1.5rem;
  font-family: "Roboto Condensed", sans-serif;
  font-size: 1rem;
  font-weight: normal;
  line-height: 1.875;
  color: var(--txt_color_3);
}

.fbhr h1 {
  font-size: 2.625rem;
  font-weight: bold;
  line-height: 1.3;
  letter-spacing: 0.25px;
  margin-bottom: 1.875rem;
}

.fbhr h2 {
  font-size: 2.063rem;
  font-weight: bold;
  line-height: 1.3;
  letter-spacing: 0.25px;
  margin-top: 3.75rem;
  margin-bottom: 1.875rem;
}

.fbhr a {
  text-decoration: underline;
}

.fbhr p,
.fbhr ul {
  margin-bottom: 1rem;
}

.fbhr ul {
  margin-inline-start: 1.875rem;
}

.fbhr li {
  margin-bottom: 0.6rem;
}

.fbhr .showCookieManagementButton:hover {
    background: var(--btn_primary_bg_hover_1);
    color: var(--btn_primary_txt_hover_1);
}

.fbhr .showCookieManagementButton {
  cursor: pointer;
  text-decoration: underline;
  background: var(--btn_primary_bg_color_1);
  color: var(--btn_primary_txt_color_1);
  padding: var(--b-spacing-s) var(--b-spacing-m);
  height: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  text-decoration: none;
  box-sizing: border-box;
  font-size: var(--b-font-size-m);
  line-height: var(--b-line-height-normal);
  font-family: var(--b-font-family-base);
  font-weight: var(--b-font-weight-bold);
  text-transform: uppercase;
  border-radius: var(--b-border-radius-xs);
  cursor: pointer;
  outline: none;
  border: none;
}
}

/* Extra large */
@media (min-width: 1200px) {
  html {
    font-size: 16px;
  }

  .fbhr {
    padding: 3rem 0;
  }
}

</style>

<div class="fbhr">
<h1 class="text-center">Cookie Policy</h1>
    <h2>Information About Cookies</h2>
    <p>When accessing our services, with your consent, we may store information on the device you use. This information is called cookies, which are small text files that contain letters and numbers to record your preferences. Cookies are stored on your device when you use our services while visiting our <a href="https://www.favbet.ro">Favbet.ro</a> website and our online pages.</p>
    <p>We also use shared local objects or "flash cookies". "Flash cookies" are similar to browser cookies. They allow us to remember your visits to our sites.</p>
    <p>Neither cookies nor flash cookies can be used to access your device or use information on your computer.</p>
    <p>We use these methods only to track the use of your services by registering your preferences.</p>
    <p>We use flash cookies and other cookies to help us show you more relevant and targeted ads.</p>
    <p>Cookies help us monitor traffic to our site, improve our services, facilitate your access to them and increase your interest in these services.</p>
    <p>We only use cookies and flash cookies for monitoring.</p>
    <h2>Why we use Cookies</h2>
    <p>Cookies are strictly necessary, they are used to allow users to browse the site and use its functions, such as accessing protected areas of the site or performing financial transactions. Without these cookies, you will not be able to use our sites and products efficiently.</p>
    <p>These cookies will contain the information collected during registration and will allow us to recognize you as a customer and provide you with the services you request. We may also use this data to better understand your online interests and preferences and to continually improve your visits to our platforms and use of our services.</p>
    <p>We use cookies to collect information for visitors to our site.</p>
    <p>Cookies allow us to recognize and count the number of visitors to our site and to see how visitors use our content and services. This helps us to improve the way our site works.</p>
    <p>Make a decision and you can always choose or reject cookies.</p>
    <p>Most web browsers automatically accept cookies, but if you prefer, you can change your browser settings to manage cookies.</p>
    <p>You can use your web browser to:</p>
    <ul>
        <li>delete all cookies;</li>
        <li>block all cookies;</li>
        <li>allows all cookies;</li>
        <li>block third-party cookies;</li>
        <li>delete all cookies when the browser is closed;</li>
        <li>open a "private browsing" / "incognito" session that allows you to browse the Internet without storing data locally;</li>
    </ul>
    <p>You can also manage your preferences in Flash Player settings to prevent the use of flash cookies.</p>
    <p>If you choose to refuse all cookies in your browser, unfortunately you will not be able to use some of the features and services on our site and some services will not work properly.</p>
    <button class="showCookieManagementButton" onClick="window.showCookieManagement()">MANAGE COOKIES</button>
</div>
`;
