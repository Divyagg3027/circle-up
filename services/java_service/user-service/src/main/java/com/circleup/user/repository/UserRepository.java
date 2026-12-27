package com.circleup.user.repository;

import com.circleup.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByAuthUserId(Long authUserId);

    Optional<User> findByUsername(String username);

    boolean existsByUsername(String username);
}