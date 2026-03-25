package com.b108.compay.domain.card.controller;

import com.b108.compay.domain.card.dto.CardListResponseDto;
import com.b108.compay.domain.card.dto.CardRegisterRequestDto;
import com.b108.compay.domain.card.dto.CardRegisterResponseDto;
import com.b108.compay.domain.card.service.CardService;
import com.b108.compay.global.common.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@Tag(name = "Card API", description = "카드 관련 API")
@RestController
@RequestMapping("/api/v2/cards")
@RequiredArgsConstructor
public class CardController {

    private final CardService cardService;

    @Operation(summary = "개인 카드 등록", description = "개인 카드 정보를 등록합니다.")
    @PostMapping("/personal")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<CardRegisterResponseDto> registerPersonalCard(
            // [TODO: JWT 구현 후] 아래 주석 해제 파라미터(@RequestParam("employeeId")) 삭제
            @RequestParam("employeeId") Long employeeId,
            @Valid @RequestBody CardRegisterRequestDto request) {
        // [TODO: JWT 구현 후] 주석 해제
        // Long employeeId = Long.parseLong(authentication.getName());

        CardRegisterResponseDto response = cardService.registerPersonalCard(employeeId, request);
        return ApiResponse.success("개인 카드가 등록되었습니다.", response);
    }

    @Operation(summary = "개인 카드 조회", description = "등록된 개인 카드 목록을 조회합니다. 카드번호는 마스킹 처리되어 반환됩니다.")
    @GetMapping("/personal")
    public ApiResponse<CardListResponseDto> getPersonalCards(
            // [TODO: JWT 구현 후] 아래 주석 해제 파라미터(@RequestParam("employeeId")) 삭제
            @RequestParam("employeeId") Long employeeId
    ) {
        // [TODO: JWT 구현 후] 주석 해제
        // Long employeeId = Long.parseLong(authentication.getName());

        CardListResponseDto response = cardService.getPersonalCards(employeeId);
        return ApiResponse.success("개인 카드 정보를 조회했습니다.", response);
    }
}
