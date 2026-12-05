/**
 * ===========================
 * PLACE ALL M+ FEATURES HERE
 * ===========================
 *
 * Nearly all features belong here, as they should have internal checks
 * for DOM elements as needed. Only core features should be placed in `app.ts`
 *
 * This determines the order in which settings will be generated on the Settings page.
 * Settings will be grouped by type and Features of one type that are called before
 * other Features of the same type will appear first.
 *
 * The order of the feature groups is not determined here.
 */
class InitFeatures {
    constructor() {
        // Initialize Global functions
        new HideHome();
        new HideSeedbox();
        new HideDonationBox();
        new BlurredHeader();
        new VaultLink();
        new MiniVaultInfo();
        new BonusPointDelta();
        new FixedNav();

        // Initialize Home Page functions
        new HideNews();
        new GiftNewest();

        // Initialize Search Page functions
        new ToggleSnatched();
        new StickySnatchedToggle();
        new PlaintextSearch();
        new ToggleSearchbox();
        new BuildTags();
        new RandomBook();

        // Initialize Request Page functions
        new GoodreadsButtonReq();
        new ToggleHiddenRequesters();
        new PlaintextRequest();

        // Initialize Torrent Page functions
        new GoodreadsButton();
        new StoryGraphButton();
        new AudibleButton();
        new CurrentlyReading();
        new TorGiftDefault();
        new RatioProtect();
        new RatioProtectIcons();
        new RatioProtectL1();
        new RatioProtectL2();
        new RatioProtectL3();
        new RatioProtectMin();

        new LatestRequests();

        // Initialize Shoutbox functions
        new PriorityUsers();
        new PriorityStyle();
        new SelfStyle();
        new MutedUsers();
        // new ReplySimple();
        // new ReplyQuote(); /* TODO: Remove these functions completely */
        new GiftButton();
        new QuickShout();
        new AddUID();
        new AddToLists();
        new StyleMention();

        // Initialize Vault functions
        new SimpleVault();
        new PotHistory();

        // Initialize User Page functions
        new UserGiftDefault();
        new UserGiftHistory();
        new Notes();

        // Initialize Forum Page functions
        new ForumFLGift();

        // Initialize Upload Page functions
        new SearchForDuplicates();
    }
}
