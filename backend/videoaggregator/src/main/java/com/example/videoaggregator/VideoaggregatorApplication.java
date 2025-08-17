package com.example.videoaggregator;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;

@SpringBootApplication
@ComponentScan(basePackages = {"com.example.videoaggregator"})
public class VideoaggregatorApplication {

	public static void main(String[] args) {
		SpringApplication.run(VideoaggregatorApplication.class, args);
	}

}