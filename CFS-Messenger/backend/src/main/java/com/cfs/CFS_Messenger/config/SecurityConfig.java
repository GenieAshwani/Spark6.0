package com.cfs.CFS_Messenger.config;

import com.cfs.CFS_Messenger.entity.Account;
import com.cfs.CFS_Messenger.repo.AccountRepository;
import com.cfs.CFS_Messenger.websocket.LiveUpdates;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;

@Configuration
public class SecurityConfig {


    @Bean
    public PasswordEncoder getInstance()
    {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public UserDetailsService user(AccountRepository accountRepository)
    {
        return username -> {
            Account account= accountRepository.findById(username)
                    .orElseThrow(()->new UsernameNotFoundException("Invalid credentials"));
            return User.withUsername(account.username)
                    .password(account.passwordHash).roles("USER").build();
        };
    }


    @Bean
    public SecurityFilterChain security(HttpSecurity http, LiveUpdates live) throws Exception
    {
        return http

                // 2. Disables HTTP Basic authentication
                .httpBasic(AbstractHttpConfigurer::disable)

                // 3. Endpoint permissions
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/csrf", "/api/register", "/api/login", "/error").permitAll()
                        .anyRequest().authenticated()
                )

                // 4. Exception handling for unauthorized API requests
                .exceptionHandling(e -> e
                        .authenticationEntryPoint(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED))
                )

                // 5. Custom Form Login processing for a REST API
                .formLogin(f -> f
                        .loginProcessingUrl("/api/login")
                        .successHandler((request, response, authentication) -> response.setStatus(204))
                        .failureHandler((request, response, exception) -> response.setStatus(401))
                )
                .logout(logout -> logout.logoutUrl("/api/logout")
                        .addLogoutHandler((request, response, authentication) -> {
                            if (authentication != null) {
                                live.closeUser(authentication.getName());
                            }
                        })
                        .logoutSuccessHandler((request, response, authentication) -> response.setStatus(204)))
                .build();
    }


}
