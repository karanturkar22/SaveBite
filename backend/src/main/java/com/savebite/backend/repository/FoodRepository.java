
package com.savebite.backend.repository;


import com.savebite.backend.entity.Food;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
@Repository
public interface FoodRepository extends JpaRepository<Food, Long> {
List<Food> findByFoodNameContainingIgnoreCase(String foodName);
List<Food> findByLocationContainingIgnoreCase(String location);
List<Food> findByDonorId(Long donorId);
}
