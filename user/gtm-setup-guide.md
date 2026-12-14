# GTM & GA4 Implementation Guide for RowthTech

## 1. GTM Container Setup

### Replace GTM ID in index.html
- Replace `GTM-XXXXXXX` with your actual GTM container ID in both places:
  - Head section script
  - Body noscript tag

## 2. Create GTM Container

### GTM Container Configuration:
1. Go to https://tagmanager.google.com
2. Create new container for rowthtech.com
3. Copy the GTM ID and replace in index.html

### GTM Tags to Create:

#### Tag 1: GA4 Configuration
- **Tag Type**: Google Analytics: GA4 Configuration
- **Measurement ID**: G-XXXXXXXXXX (your GA4 property ID)
- **Trigger**: All Pages

#### Tag 2: GA4 Event - Page Views
- **Tag Type**: Google Analytics: GA4 Event
- **Configuration Tag**: Select GA4 Configuration tag
- **Event Name**: page_view
- **Trigger**: History Change (for SPA routing)

#### Tag 3: GA4 Event - Form Submissions
- **Tag Type**: Google Analytics: GA4 Event
- **Configuration Tag**: Select GA4 Configuration tag
- **Event Name**: form_submit
- **Trigger**: Custom Event - form_submit

#### Tag 4: GA4 Event - Lead Generation
- **Tag Type**: Google Analytics: GA4 Event
- **Configuration Tag**: Select GA4 Configuration tag
- **Event Name**: generate_lead
- **Trigger**: Custom Event - generate_lead

#### Tag 5: Web Vitals
- **Tag Type**: Google Analytics: GA4 Event
- **Configuration Tag**: Select GA4 Configuration tag
- **Event Name**: web_vitals
- **Parameters**:
  - metric_name: {{DLV - metric_name}}
  - metric_value: {{DLV - metric_value}}
  - metric_rating: {{DLV - metric_rating}}
- **Trigger**: Custom Event - web_vitals

## 3. GTM Triggers to Create:

### Trigger 1: History Change (SPA Routing)
- **Trigger Type**: History Change
- **Name**: History Change - All Pages

### Trigger 2: Form Submit Events
- **Trigger Type**: Custom Event
- **Event Name**: form_submit

### Trigger 3: Lead Generation Events
- **Trigger Type**: Custom Event
- **Event Name**: generate_lead

### Trigger 4: Web Vitals Events
- **Trigger Type**: Custom Event
- **Event Name**: web_vitals

## 4. GTM Variables to Create:

### Built-in Variables (Enable these):
- Page URL
- Page Hostname
- Page Path
- Referrer
- Click Element
- Click Text
- Form Element
- Form Text

### Custom Variables:
1. **DLV - metric_name**
   - Type: Data Layer Variable
   - Data Layer Variable Name: metric_name

2. **DLV - metric_value**
   - Type: Data Layer Variable
   - Data Layer Variable Name: metric_value

3. **DLV - metric_rating**
   - Type: Data Layer Variable
   - Data Layer Variable Name: metric_rating

4. **DLV - page_title**
   - Type: Data Layer Variable
   - Data Layer Variable Name: page_title

5. **DLV - form_name**
   - Type: Data Layer Variable
   - Data Layer Variable Name: form_name

## 5. GA4 Property Setup

### Create GA4 Property:
1. Go to https://analytics.google.com
2. Create new GA4 property for rowthtech.com
3. Copy Measurement ID (G-XXXXXXXXXX)
4. Add to GTM GA4 Configuration tag

### GA4 Conversions to Set Up:
1. **Contact Form Submission**
   - Event: generate_lead
   - Condition: form_type equals "contact"

2. **Phone Click**
   - Event: generate_lead
   - Condition: method equals "phone"

3. **Cost Estimation Completion**
   - Event: begin_checkout
   - Condition: estimation_type is not empty

4. **Service Page Engagement**
   - Event: view_item
   - Condition: item_category equals "service"

## 6. Google Search Console

### Verification:
1. Go to https://search.google.com/search-console
2. Add property for rowthtech.com
3. Verify using GA4 (automatic if GA4 is set up)

### Sitemap Submission:
- Submit sitemap: https://www.rowthtech.com/sitemap.xml

## 7. Testing & QA

### GTM Preview Mode:
1. Enable Preview mode in GTM
2. Test all page navigations
3. Test form submissions
4. Verify events in dataLayer

### GA4 DebugView:
1. Enable Debug mode in GA4
2. Test events are firing correctly
3. Verify conversion tracking

## 8. Looker Studio Dashboard

### Connect Data Sources:
1. GA4 property
2. Google Search Console
3. Web Vitals data

### Key Metrics to Track:
- Page views and sessions
- Conversion events
- Web Vitals scores
- Search Console data
- User engagement metrics

## Implementation Notes:

- All tracking code is already implemented in the React app
- No design changes required
- Events automatically fire based on user interactions
- Web Vitals are automatically tracked
- SPA routing is handled automatically

## Files Modified/Created:
- `/public/index.html` - GTM container code
- `/src/utils/analytics.js` - Event tracking functions
- `/src/utils/webVitals.js` - Web Vitals tracking
- `/src/hooks/usePageTracking.js` - SPA page tracking
- `/src/components/AnalyticsWrapper.jsx` - Tracking components
- `/src/App.jsx` - Integration of tracking hooks