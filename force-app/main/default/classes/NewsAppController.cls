public with sharing class NewsAppController {
    @AuraEnabled(cacheable=true)
    public static List<Map<String, Object>> retriveNews(String countryCode, String category) {
        NewsApiDetails__mdt newsApiDetails = [
            SELECT Endpoint__c, Api_Key__c
            FROM NewsApiDetails__mdt
            WHERE DeveloperName = 'News_App_Integration'
            LIMIT 1
        ];

        // Build URL with parameters
        String endpoint = newsApiDetails.Endpoint__c 
            + '?country=' + countryCode
            + '&category=' + category
            + '&apiKey=' + newsApiDetails.Api_Key__c;

        HttpRequest httpRequest = new HttpRequest();
        httpRequest.setEndpoint(endpoint);
        httpRequest.setMethod('GET');

        Http http = new Http();
        HttpResponse httpResponse;

        String responseBody;

        try {
            httpResponse = http.send(httpRequest);

            if (httpResponse.getStatusCode() == 200) {
                responseBody = httpResponse.getBody();
                if(String.isBlank(responseBody)) {
                    throw new CalloutException('Response body is empty.');
                }
                Map<String, Object> responseMap = (Map<String, Object>) JSON.deserializeUntyped(responseBody);
                if (responseMap.containsKey('articles')) {
                    return (List<Map<String, Object>>) responseMap.get('articles');
                } else {
                    throw new CalloutException('Response does not contain articles key.');
                }
            } else {
                throw new CalloutException('HTTP Request failed: ' + httpResponse.getStatusCode());
            }
        } catch (Exception e) {
            throw new CalloutException('Error: ' + e.getMessage());
        }

        // return new List<Map<String, Object>>();
    }
}
