package com.example.chat.config;

import com.example.chat.repository.AccountRepository;
import com.example.chat.websocket.LiveUpdates;

import org.springframework.context.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.userdetails.*;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;

@Configuration
public class SecurityConfig {
    @Bean PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }
    @Bean UserDetailsService users(AccountRepository accounts) {
        return username -> {
            var account = accounts.findById(username).orElseThrow(() -> new UsernameNotFoundException("Invalid credentials"));
            return User.withUsername(account.username).password(account.passwordHash).roles("USER").build();
        };
    }
    @Bean SecurityFilterChain security(HttpSecurity http, LiveUpdates live) throws Exception {
        return http.authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/csrf", "/api/register", "/api/login", "/error").permitAll()
                .anyRequest().authenticated())
            .exceptionHandling(e -> e.authenticationEntryPoint(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED)))
            .formLogin(form -> form.loginProcessingUrl("/api/login")
                .successHandler((req, res, auth) -> res.setStatus(204))
                .failureHandler((req, res, ex) -> res.setStatus(401)))
            .logout(logout -> logout.logoutUrl("/api/logout")
                .addLogoutHandler((req, res, auth) -> { if (auth != null) live.closeUser(auth.getName()); })
                .logoutSuccessHandler((req, res, auth) -> res.setStatus(204)))
            .build();
    }
}
