package com.email.writer.service;

import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import com.email.writer.app.EmailRequest;
//Replace tools.jackson with these
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
@Service
public class EmailGeneratorService {

	@Value("${gemini.api.url}")
	private String geminiApiUrl;
	
	@Value("${gemini.api.key}")
	private String geminiApiKey;
	
	
	private WebClient webClient;
	
	public EmailGeneratorService(WebClient webClient) {
		this.webClient=webClient;
	}
	
	
	public String generateEmailRequest(EmailRequest emailRequest) {

		// BUILD THE PROMPT

		String prompt = buildPrompt(emailRequest);
		// CRAFT a request

		Map<String, Object> requestBody = Map.of("contents",
				new Object[] { Map.of("parts", new Object[] { Map.of("text", prompt) }) }

		);
		String cleanUrl = geminiApiUrl.trim();
	    String cleanKey = geminiApiKey.trim();
	    String finalUri = cleanUrl + "?key=" + cleanKey;

	    System.out.println("DEBUG - Final URL: " + finalUri);
		// Do request and get response
		 
		String response =webClient.post()
				.uri(finalUri)
				.header("Content-Type","application/json")
				.bodyValue(requestBody)
				.retrieve()
				.bodyToMono(String.class)
				.block();
		
		// Extract response and  Return 
		System.out.println("calling : "+ geminiApiUrl + "?key=" + geminiApiKey);
		return extractResponseContent(response);

	}

	private String extractResponseContent(String response) {
		// TODO Auto-generated method stub
		try {
			ObjectMapper mapper = new ObjectMapper();
			JsonNode rootNode = mapper.readTree(response);
			JsonNode textNode =rootNode
					.path("candidates")
					.path(0)
					.path("content")
					.path("parts")
					.path(0)
					.path("text");
			if(textNode.isMissingNode()) {
				return "No response text found";
			}
			return textNode.textValue();
			
			
		}catch(Exception e) {
			e.printStackTrace();
			return "error processing request";
		}

	}


	private String buildPrompt(EmailRequest emailRequest) {
		// TODO Auto-generated method stub

		StringBuilder prompt = new StringBuilder();
		prompt.append(
				"generate a professional email reply for the following email content.Please don't generate a subject line");
		if (emailRequest.getTone() != null && !emailRequest.getTone().isEmpty()) {
			prompt.append("use a ").append(emailRequest.getTone()).append(" tone.");
		}

		prompt.append("\n Original email: \n").append(emailRequest.getEmailContent());
		return prompt.toString();
	}

}
