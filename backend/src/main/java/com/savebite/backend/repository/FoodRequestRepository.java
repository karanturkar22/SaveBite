
package com.savebite.backend.repository;

import com.savebite.backend.entity.FoodRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FoodRequestRepository
        extends JpaRepository<FoodRequest, Long> {

    List<FoodRequest> findByReceiverId(Long receiverId);

    List<FoodRequest> findByFoodId(Long foodId);
}
